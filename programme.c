#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>
#include <math.h>
#include <errno.h>
#include <limits.h>
#include <stdarg.h>

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#else
#ifdef _WIN32
#ifndef WIN32_LEAN_AND_MEAN
#define WIN32_LEAN_AND_MEAN
#endif
#include <winsock2.h>
#include <ws2tcpip.h>
typedef SOCKET socket_t;
#else
#include <sys/types.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <sys/time.h>
#include <unistd.h>
#include <signal.h>
#include <pthread.h>
typedef int socket_t;
#define INVALID_SOCKET (-1)
#define SOCKET_ERROR (-1)
#endif
#include <time.h>
#endif

#define DEFAULT_PORT 8080
#define RESPONSE_BUFFER_SIZE (2 * 1024 * 1024)
#define MAX_HTTP_REQUEST_SIZE 8192
#define MAX_EXPRESSION_LENGTH 1024
#define MAX_WASM_BATCH_POINTS 65536
#define MAX_PARSE_DEPTH 32
#define CLIENT_RECEIVE_TIMEOUT_SECONDS 2
#define CLIENT_SEND_TIMEOUT_SECONDS 5
#define CLIENT_REQUEST_TIMEOUT_SECONDS 5
/* Bounded thread pool: a slowloris client can occupy at most one
   worker for the request deadline, never the whole server. When all
   workers and the queue are full, new connections are rejected fast
   with 503 instead of queueing without bound. */
#define WORKER_THREAD_COUNT 8
#define CONNECTION_QUEUE_CAPACITY 64
/* Per-connection stack use is well under 100 KB (CompiledExpr ~19 KB,
   RPN eval stack 4 KB, request/path buffers ~13 KB); 2 MB is ample
   headroom and keeps 8 workers cheap. */
#define WORKER_STACK_SIZE (2 * 1024 * 1024)
/* Per-IP rate limiting (token bucket, checked early in the handler,
   before any plotting work). Sizing: WASM is the primary engine, so
   server traffic is fallback only; the heaviest legitimate pattern is
   parameter animation in server mode, throttled client-side to
   15 plots/s x 2 functions (f+g) = 30 req/s from one student. A
   240-token burst refilling at 80/s absorbs page loads, reloads and
   several students behind one school NAT, while capping a flooder at
   80 req/s sustained. The concurrent-API cap (6, the browser
   per-host connection limit; animation keeps at most 2 in flight)
   stops one IP from occupying all 8 workers with valid requests,
   leaving headroom for everyone else. Queued connections are still
   FIFO-shared, but the queue is bounded, drains in milliseconds per
   request, and idle/slowloris connections are bounded by the pool,
   queue cap and socket timeouts. /health is exempt so Render health
   checks and the keep-warm ping are never throttled. */
#define RATE_LIMIT_TABLE_SIZE 1024
#define RATE_LIMIT_BURST_TOKENS 240.0
#define RATE_LIMIT_REFILL_PER_SECOND 80.0
#define RATE_LIMIT_MAX_CONCURRENT_API 6
#define PI_VAL 3.14159265358979323846
#define E_VAL  2.71828182845904523536
#define SECURITY_HEADERS \
    "X-Content-Type-Options: nosniff\r\n" \
    "X-Frame-Options: DENY\r\n" \
    "Referrer-Policy: strict-origin-when-cross-origin\r\n" \
    "Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), display-capture=(), autoplay=(), fullscreen=(self)\r\n" \
    "Cross-Origin-Opener-Policy: same-origin\r\n" \
    "Cross-Origin-Resource-Policy: same-origin\r\n" \
    "X-Permitted-Cross-Domain-Policies: none\r\n" \
    "Strict-Transport-Security: max-age=31536000; includeSubDomains\r\n" \
    "Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com; " \
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " \
        "font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; " \
        "connect-src 'self' https://cloudflareinsights.com; " \
        "object-src 'none'; frame-src 'none'; worker-src 'none'; " \
        "base-uri 'none'; form-action 'self'; frame-ancestors 'none'\r\n"

// --- 1. PARSEUR MATHÉMATIQUE (compilation RPN, évaluation par point) ---
/* L'expression est compilée UNE fois en notation polonaise inverse
   (RPN), puis évaluée pour chaque point d'échantillonnage. Le
   compilateur suit exactement la même grammaire et les mêmes
   comportements limites que l'ancien parseur récursif qui
   ré-analysait la chaîne à chaque évaluation : notation sin^2(x),
   multiplication implicite, fonctions non supportées (sinh, cosh…)
   donnant NAN, hexadécimal refusé, limite de profondeur, et tout
   caractère restant après l'expression rend le résultat NAN. */
typedef enum {
    OP_CONST, OP_X, OP_A, OP_B,
    OP_ADD, OP_SUB, OP_MUL, OP_DIV, OP_POW, OP_POW_SWAP, OP_NEG,
    OP_SIN, OP_COS, OP_TAN, OP_ASIN, OP_ACOS, OP_ATAN,
    OP_SQRT, OP_ABS, OP_EXP, OP_LOG10, OP_LN, OP_LOG2,
    OP_DROP
} RpnOp;

/* Implicit multiplication emits an extra OP_MUL per primary, so a
   1024-char expression like "xxx..." needs ~2 tokens per character. */
#define MAX_RPN_TOKENS (2 * MAX_EXPRESSION_LENGTH + 64)
/* RPN stack depth is bounded by the parse-depth limit (right-nested
   constructs) plus a few pending operands per level; 512 is far
   above anything the grammar can produce. */
#define MAX_RPN_STACK 512

typedef struct {
    double values[MAX_RPN_TOKENS];
    unsigned char ops[MAX_RPN_TOKENS];
    int count;
    int valid;
    int angle_degrees;
} CompiledExpr;

typedef struct {
    CompiledExpr *out;
    unsigned parse_depth;
    int overflow;
} CompileContext;

static void emit(CompileContext *context, RpnOp op, double value) {
    if (context->out->count >= MAX_RPN_TOKENS) {
        context->overflow = 1;
        return;
    }
    context->out->ops[context->out->count] = (unsigned char)op;
    context->out->values[context->out->count] = value;
    context->out->count++;
}

static int enter_parse_depth(CompileContext *context) {
    if (context->parse_depth >= MAX_PARSE_DEPTH) return 0;
    context->parse_depth++;
    return 1;
}

static void leave_parse_depth(CompileContext *context) {
    context->parse_depth--;
}

void skip_spaces(const char **p) {
    while (**p && isspace((unsigned char)**p)) (*p)++;
}

/* Case-insensitive prefix match for function/constant names (SIN, Pi, ...). */
static int starts_with_ci(const char *p, const char *name) {
    while (*name) {
        if (tolower((unsigned char)*p) != (unsigned char)*name) return 0;
        p++;
        name++;
    }
    return 1;
}

int starts_primary(const char **p) {
    skip_spaces(p);
    if (**p == '(' || **p == 'x' || **p == 'X' ||
        **p == 'n' || **p == 'N' || **p == 'u' || **p == 'U' ||
        **p == 'a' || **p == 'A' || **p == 'b' || **p == 'B' ||
        **p == 'e' || **p == 'E' ||
        isdigit((unsigned char)**p)) return 1;
    if (**p == '.' && isdigit((unsigned char)(*p)[1])) return 1;
    return starts_with_ci(*p, "sin") || starts_with_ci(*p, "cos") ||
           starts_with_ci(*p, "tan") || starts_with_ci(*p, "asin") ||
           starts_with_ci(*p, "acos") || starts_with_ci(*p, "atan") ||
           starts_with_ci(*p, "sqrt") ||
           starts_with_ci(*p, "abs") || starts_with_ci(*p, "exp") ||
           starts_with_ci(*p, "log") || starts_with_ci(*p, "ln") ||
           starts_with_ci(*p, "log2") ||
           starts_with_ci(*p, "pi");
}

void compile_expr(const char **p, CompileContext *context);
void compile_unary(const char **p, CompileContext *context);
void compile_primary(const char **p, CompileContext *context);

/* Function-power notation: sin^2(x) means (sin(x))^2. After a function
   name, consume an optional ^exponent (sin^2, cos^-1, ln^(1/2)); the
   exponent tokens are emitted first and OP_POW_SWAP later combines
   them with the function value. A negative exponent is a power, never
   an inverse function: tan^-1(x) is 1/tan(x). */
static int compile_function_power(const char **p, CompileContext *context) {
    skip_spaces(p);
    if (**p != '^') return 0;
    (*p)++;
    if (!enter_parse_depth(context)) {
        emit(context, OP_CONST, NAN);
        return 1;
    }
    compile_unary(p, context);
    leave_parse_depth(context);
    return 1;
}

static void compile_function(const char **p, CompileContext *context, RpnOp op) {
    int has_power = compile_function_power(p, context);
    if (!enter_parse_depth(context)) {
        if (has_power) emit(context, OP_DROP, 0.0);
        emit(context, OP_CONST, NAN);
        return;
    }
    /* Argument is a primary only: sin 2x is sin(2)*x, sin x+1 is
       sin(x)+1. A leading sign is allowed: sin -x is sin(-x). */
    skip_spaces(p);
    if (**p == '-' || **p == '+') compile_unary(p, context);
    else compile_primary(p, context);
    leave_parse_depth(context);
    emit(context, op, 0.0);
    if (has_power) emit(context, OP_POW_SWAP, 0.0);
}

void compile_primary(const char **p, CompileContext *context) {
    skip_spaces(p);

    if (**p == '(') {
        (*p)++;
        if (!enter_parse_depth(context)) {
            emit(context, OP_CONST, NAN);
            return;
        }
        compile_expr(p, context);
        leave_parse_depth(context);
        skip_spaces(p);
        if (**p != ')') {
            emit(context, OP_DROP, 0.0);
            emit(context, OP_CONST, NAN);
            return;
        }
        (*p)++;
        return;
    }

    /* Unsupported function names must not be silently misparsed, e.g.
       sinh(x) as sin(h*x) or floor(x) as f*l*o*o*r(x). Consume the name and
       emit NAN so the whole expression is reported as undefined. */
    {
        static const char *const unsupported[] = {
            "sinh", "cosh", "tanh",
            "floor", "ceil", "round", "sign", "min", "max"
        };
        for (size_t i = 0; i < sizeof(unsupported) / sizeof(unsupported[0]); i++) {
            if (starts_with_ci(*p, unsupported[i])) {
                *p += strlen(unsupported[i]);
                emit(context, OP_CONST, NAN);
                return;
            }
        }
    }
    if (starts_with_ci(*p, "sin"))  { *p += 3; compile_function(p, context, OP_SIN); return; }
    if (starts_with_ci(*p, "cos"))  { *p += 3; compile_function(p, context, OP_COS); return; }
    if (starts_with_ci(*p, "tan"))  { *p += 3; compile_function(p, context, OP_TAN); return; }
    if (starts_with_ci(*p, "asin")) { *p += 4; compile_function(p, context, OP_ASIN); return; }
    if (starts_with_ci(*p, "acos")) { *p += 4; compile_function(p, context, OP_ACOS); return; }
    if (starts_with_ci(*p, "atan")) { *p += 4; compile_function(p, context, OP_ATAN); return; }
    if (starts_with_ci(*p, "sqrt")) { *p += 4; compile_function(p, context, OP_SQRT); return; }
    if (starts_with_ci(*p, "abs"))  { *p += 3; compile_function(p, context, OP_ABS); return; }
    if (starts_with_ci(*p, "exp"))  { *p += 3; compile_function(p, context, OP_EXP); return; }
    if (starts_with_ci(*p, "log2")) { *p += 4; compile_function(p, context, OP_LOG2); return; }
    if (starts_with_ci(*p, "log"))  { *p += 3; compile_function(p, context, OP_LOG10); return; }
    if (starts_with_ci(*p, "ln"))   { *p += 2; compile_function(p, context, OP_LN); return; }
    if (starts_with_ci(*p, "pi"))   { *p += 2; emit(context, OP_CONST, PI_VAL); return; }

    if (**p == 'x' || **p == 'X' || **p == 'n' || **p == 'N' ||
        **p == 'u' || **p == 'U') { (*p)++; emit(context, OP_X, 0.0); return; }
    if (**p == 'a' || **p == 'A') { (*p)++; emit(context, OP_A, 0.0); return; }
    if (**p == 'b' || **p == 'B') { (*p)++; emit(context, OP_B, 0.0); return; }
    if (**p == 'e' || **p == 'E') { (*p)++; emit(context, OP_CONST, E_VAL); return; }

    // Les nombres (décimaux uniquement : strtod accepterait aussi
    // l'hexadécimal, ex. 0x10 = 16, ce qui n'est pas la syntaxe annoncée)
    if ((*p)[0] == '0' && ((*p)[1] == 'x' || (*p)[1] == 'X')) {
        *p += 2;
        emit(context, OP_CONST, NAN);
        return;
    }
    if (!isdigit((unsigned char)**p) &&
        !(**p == '.' && isdigit((unsigned char)(*p)[1]))) {
        /* Not a number start: strtod would otherwise accept the
           literals "inf"/"infinity"/"nan", which are not part of
           the documented syntax. */
        emit(context, OP_CONST, NAN);
        return;
    }
    char *end;
    double val = strtod(*p, &end);
    if (end != *p) {
        *p = end;
        emit(context, OP_CONST, val);
        return;
    }
    emit(context, OP_CONST, NAN);
}

void compile_power(const char **p, CompileContext *context);

void compile_unary(const char **p, CompileContext *context) {
    skip_spaces(p);
    if (**p == '-' || **p == '+') {
        int negative = **p == '-';
        (*p)++;
        if (!enter_parse_depth(context)) {
            emit(context, OP_CONST, NAN);
            return;
        }
        compile_unary(p, context);
        leave_parse_depth(context);
        if (negative) emit(context, OP_NEG, 0.0);
        return;
    }
    compile_power(p, context);
}

void compile_power(const char **p, CompileContext *context) {
    compile_primary(p, context);
    skip_spaces(p);
    if (**p == '^') {
        (*p)++;
        if (!enter_parse_depth(context)) {
            emit(context, OP_DROP, 0.0);
            emit(context, OP_CONST, NAN);
            return;
        }
        compile_unary(p, context);
        leave_parse_depth(context);
        emit(context, OP_POW, 0.0);
    }
}

void compile_term(const char **p, CompileContext *context) {
    compile_unary(p, context);
    while (1) {
        skip_spaces(p);
        if (**p == '*') { (*p)++; compile_unary(p, context); emit(context, OP_MUL, 0.0); }
        else if (**p == '/') { (*p)++; compile_unary(p, context); emit(context, OP_DIV, 0.0); }
        else if (starts_primary(p)) { compile_unary(p, context); emit(context, OP_MUL, 0.0); }
        else break;
    }
}

void compile_expr(const char **p, CompileContext *context) {
    compile_term(p, context);
    while (1) {
        skip_spaces(p);
        if (**p == '+') { (*p)++; compile_term(p, context); emit(context, OP_ADD, 0.0); }
        else if (**p == '-') { (*p)++; compile_term(p, context); emit(context, OP_SUB, 0.0); }
        else break;
    }
}

/* Compile once; valid is 0 when trailing characters remain (the old
   evaluator returned NAN in that case) or on token overflow. */
static void compile_expression(const char *expr, int angle_degrees, CompiledExpr *out) {
    const char *p = expr;
    CompileContext context = { out, 0, 0 };
    out->count = 0;
    out->angle_degrees = angle_degrees;
    compile_expr(&p, &context);
    skip_spaces(&p);
    out->valid = (*p == '\0' && !context.overflow);
}

static double eval_compiled(const CompiledExpr *prog, double x, double a, double b) {
    if (!prog->valid) return NAN;
    double stack[MAX_RPN_STACK];
    int sp = 0;
    for (int i = 0; i < prog->count; i++) {
        if (sp >= MAX_RPN_STACK) return NAN;
        /* Defensive: the grammar always emits operands before their
           operator, but never trust that with stack indexing. */
        switch ((RpnOp)prog->ops[i]) {
            case OP_ADD: case OP_SUB: case OP_MUL: case OP_DIV:
            case OP_POW: case OP_POW_SWAP:
                if (sp < 2) return NAN;
                break;
            case OP_NEG: case OP_SIN: case OP_COS: case OP_TAN:
            case OP_ASIN: case OP_ACOS: case OP_ATAN: case OP_SQRT:
            case OP_ABS: case OP_EXP: case OP_LOG10: case OP_LN: case OP_LOG2:
            case OP_DROP:
                if (sp < 1) return NAN;
                break;
            default:
                break;
        }
        switch ((RpnOp)prog->ops[i]) {
            case OP_CONST: stack[sp++] = prog->values[i]; break;
            case OP_X: stack[sp++] = x; break;
            case OP_A: stack[sp++] = a; break;
            case OP_B: stack[sp++] = b; break;
            case OP_ADD: sp--; stack[sp - 1] += stack[sp]; break;
            case OP_SUB: sp--; stack[sp - 1] -= stack[sp]; break;
            case OP_MUL: sp--; stack[sp - 1] *= stack[sp]; break;
            case OP_DIV: sp--; stack[sp - 1] /= stack[sp]; break;
            case OP_POW: sp--; stack[sp - 1] = pow(stack[sp - 1], stack[sp]); break;
            case OP_POW_SWAP: {
                /* Stack: [..., exponent, function value] */
                double function_value = stack[--sp];
                double exponent = stack[--sp];
                stack[sp++] = pow(function_value, exponent);
                break;
            }
            case OP_NEG: stack[sp - 1] = -stack[sp - 1]; break;
            case OP_SIN: {
                double v = stack[sp - 1];
                stack[sp - 1] = sin(prog->angle_degrees ? v * PI_VAL / 180.0 : v);
                break;
            }
            case OP_COS: {
                double v = stack[sp - 1];
                stack[sp - 1] = cos(prog->angle_degrees ? v * PI_VAL / 180.0 : v);
                break;
            }
            case OP_TAN: {
                double v = stack[sp - 1];
                stack[sp - 1] = tan(prog->angle_degrees ? v * PI_VAL / 180.0 : v);
                break;
            }
            case OP_ASIN: {
                double v = asin(stack[sp - 1]);
                stack[sp - 1] = prog->angle_degrees ? v * 180.0 / PI_VAL : v;
                break;
            }
            case OP_ACOS: {
                double v = acos(stack[sp - 1]);
                stack[sp - 1] = prog->angle_degrees ? v * 180.0 / PI_VAL : v;
                break;
            }
            case OP_ATAN: {
                double v = atan(stack[sp - 1]);
                stack[sp - 1] = prog->angle_degrees ? v * 180.0 / PI_VAL : v;
                break;
            }
            case OP_SQRT: stack[sp - 1] = sqrt(stack[sp - 1]); break;
            case OP_ABS: stack[sp - 1] = fabs(stack[sp - 1]); break;
            case OP_EXP: stack[sp - 1] = exp(stack[sp - 1]); break;
            case OP_LOG10: stack[sp - 1] = log10(stack[sp - 1]); break;
            case OP_LN: stack[sp - 1] = log(stack[sp - 1]); break;
            case OP_LOG2: stack[sp - 1] = log2(stack[sp - 1]); break;
            case OP_DROP: sp--; break;
        }
    }
    return sp == 1 ? stack[0] : NAN;
}

double eval_function(const char *expr, double x, double a, double b, int angle_degrees) {
#ifdef __EMSCRIPTEN__
    /* WASM is single-threaded and the JS layer evaluates one point at
       a time (derivatives, integral, variation probes: thousands of
       calls per plot). Cache the last compiled program so repeated
       point evaluation does not re-parse the expression every call.
       The native server must NOT use this cache: its worker threads
       would race on the shared state, and it already compiles once
       per request via CompiledExpr directly. */
    static CompiledExpr cached_prog;
    static char cached_expr[MAX_EXPRESSION_LENGTH + 1];
    static int cached_angle = -1;
    if (cached_angle != angle_degrees ||
        strcmp(cached_expr, expr) != 0) {
        compile_expression(expr, angle_degrees, &cached_prog);
        snprintf(cached_expr, sizeof(cached_expr), "%s", expr);
        cached_angle = angle_degrees;
    }
    return eval_compiled(&cached_prog, x, a, b);
#else
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    return eval_compiled(&prog, x, a, b);
#endif
}

/* True at a cusp/kink like abs(x) at 0, where the central difference
   reports a bogus 0. One-sided slopes keep opposite signs and do not
   shrink when h is refined, unlike a smooth extremum (x^2 at 0),
   whose one-sided slopes shrink proportionally to h. */
static int is_kink_compiled(const CompiledExpr *prog, double x, double a, double b,
                            double fx) {
    double h = 1e-5 * fmax(1.0, fabs(x));
    double left = (fx - eval_compiled(prog, x - h, a, b)) / h;
    double right = (eval_compiled(prog, x + h, a, b) - fx) / h;
    if (!isfinite(left) || !isfinite(right)) return 0;
    if ((left < 0.0 && right > 0.0) || (left > 0.0 && right < 0.0)) {
        double h2 = h / 10.0;
        double left2 = (fx - eval_compiled(prog, x - h2, a, b)) / h2;
        double right2 = (eval_compiled(prog, x + h2, a, b) - fx) / h2;
        if (isfinite(left2) && isfinite(right2) &&
            ((left2 < 0.0 && right2 > 0.0) || (left2 > 0.0 && right2 < 0.0)) &&
            fmin(fabs(left2), fabs(right2)) >
                0.5 * fmin(fabs(left), fabs(right)) &&
            fmin(fabs(left2), fabs(right2)) > 1e-6) {
            return 1;
        }
    }
    return 0;
}

static double derivative_compiled(const CompiledExpr *prog, double x, double a, double b) {
    /* Undefined where f itself is undefined (e.g. 1/x at 0): the central
       difference alone would report a huge bogus slope across the pole. */
    double fx = eval_compiled(prog, x, a, b);
    if (!isfinite(fx)) return NAN;
    if (is_kink_compiled(prog, x, a, b, fx)) return NAN;
    double h = 1e-5 * fmax(1.0, fabs(x));
    return (eval_compiled(prog, x + h, a, b) -
            eval_compiled(prog, x - h, a, b)) / (2.0 * h);
}

double derivative_function(const char *expr, double x, double a, double b, int angle_degrees) {
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    return derivative_compiled(&prog, x, a, b);
}

static double second_derivative_compiled(const CompiledExpr *prog, double x,
                                         double a, double b) {
    double fx = eval_compiled(prog, x, a, b);
    if (!isfinite(fx)) return NAN;
    if (is_kink_compiled(prog, x, a, b, fx)) return NAN;
    double h = 1e-4 * fmax(1.0, fabs(x));
    return (eval_compiled(prog, x + h, a, b) -
            2.0 * eval_compiled(prog, x, a, b) +
            eval_compiled(prog, x - h, a, b)) / (h * h);
}

static double second_derivative_with_context(const char *expr, double x,
                                            double a, double b, int angle_degrees) {
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    return second_derivative_compiled(&prog, x, a, b);
}

double second_derivative_function(const char *expr, double x) {
    return second_derivative_with_context(expr, x, 1.0, 1.0, 0);
}

static int compare_doubles(const void *left, const void *right) {
    double a = *(const double *)left;
    double b = *(const double *)right;
    return (a > b) - (a < b);
}

static double integrate_compiled(const CompiledExpr *prog, double xmin, double xmax,
                                 double a, double b) {
    const int steps = 1000;
    if (xmin == xmax) return 0.0;
    double dx = (xmax - xmin) / steps;
    if (!isfinite(dx) || dx == 0.0) return NAN;
    double ys[1001];
    double magnitudes[1001];
    for (int i = 0; i <= steps; i++) {
        ys[i] = eval_compiled(prog, xmin + i * dx, a, b);
        if (!isfinite(ys[i])) return NAN;
        magnitudes[i] = fabs(ys[i]);
    }
    /* Median magnitude via qsort of 1001 doubles. */
    qsort(magnitudes, (size_t)(steps + 1), sizeof(double),
          compare_doubles);
    double median_abs = magnitudes[steps / 2];
    double sum = ys[0] + ys[steps];
    for (int i = 1; i < steps; i++) {
        /* Interior pole between samples (e.g. 1/(x-0.000123) on
           [-1,1]): a sign flip with both magnitudes huge compared
           to the median is an asymptote, not a root, and the
           Simpson sum would be a finite bogus number. */
        if (((ys[i - 1] < 0.0 && ys[i] > 0.0) ||
             (ys[i - 1] > 0.0 && ys[i] < 0.0)) &&
            fmin(fabs(ys[i - 1]), fabs(ys[i])) > 10.0 &&
            fmin(fabs(ys[i - 1]), fabs(ys[i])) > 50.0 * median_abs) {
            return NAN;
        }
        sum += (i % 2 ? 4.0 : 2.0) * ys[i];
    }
    return sum * dx / 3.0;
}

double integrate_function(const char *expr, double xmin, double xmax,
                          double a, double b, int angle_degrees) {
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    return integrate_compiled(&prog, xmin, xmax, a, b);
}

#ifdef __EMSCRIPTEN__
static int wasm_expression_is_valid(const char *expr) {
    if (!expr || !*expr) return 0;
    size_t length = 0;
    while (length <= MAX_EXPRESSION_LENGTH && expr[length]) length++;
    return length > 0 && length <= MAX_EXPRESSION_LENGTH;
}

EMSCRIPTEN_KEEPALIVE
double wasm_eval_point(const char *expr, double x, int angle_degrees) {
    if (!wasm_expression_is_valid(expr) || !isfinite(x)) return NAN;
    return eval_function(expr, x, 1.0, 1.0, angle_degrees != 0);
}

EMSCRIPTEN_KEEPALIVE
double wasm_eval_point_params(const char *expr, double x, double a, double b,
                              int angle_degrees) {
    if (!wasm_expression_is_valid(expr) || !isfinite(x) ||
        !isfinite(a) || !isfinite(b)) return NAN;
    return eval_function(expr, x, a, b, angle_degrees != 0);
}

EMSCRIPTEN_KEEPALIVE
void wasm_eval_batch(const char *expr, double x_min, double x_max, int num_points,
                     int angle_degrees, double *out_y) {
    if (!out_y || num_points <= 0 || num_points > MAX_WASM_BATCH_POINTS) return;
    if (!wasm_expression_is_valid(expr) || !isfinite(x_min) || !isfinite(x_max) ||
        x_min > x_max || !isfinite(x_max - x_min)) {
        for (int i = 0; i < num_points; i++) out_y[i] = NAN;
        return;
    }

    CompiledExpr prog;
    compile_expression(expr, angle_degrees != 0, &prog);
    const double dx = num_points > 1
        ? (x_max - x_min) / (double)(num_points - 1)
        : 0.0;
    for (int i = 0; i < num_points; i++) {
        const double x = num_points > 1 ? x_min + i * dx : x_min;
        const double y = eval_compiled(&prog, x, 1.0, 1.0);
        out_y[i] = isfinite(y) ? y : NAN;
    }
}

EMSCRIPTEN_KEEPALIVE
void wasm_eval_batch_params(const char *expr, double x_min, double x_max,
                            int num_points, double a, double b, int angle_degrees,
                            double *out_y) {
    if (!out_y || num_points <= 0 || num_points > MAX_WASM_BATCH_POINTS) return;
    if (!wasm_expression_is_valid(expr) || !isfinite(x_min) || !isfinite(x_max) ||
        !isfinite(a) || !isfinite(b) || x_min > x_max ||
        !isfinite(x_max - x_min)) {
        for (int i = 0; i < num_points; i++) out_y[i] = NAN;
        return;
    }

    CompiledExpr prog;
    compile_expression(expr, angle_degrees != 0, &prog);
    const double dx = num_points > 1
        ? (x_max - x_min) / (double)(num_points - 1)
        : 0.0;
    for (int i = 0; i < num_points; i++) {
        const double x = num_points > 1 ? x_min + i * dx : x_min;
        const double y = eval_compiled(&prog, x, a, b);
        out_y[i] = isfinite(y) ? y : NAN;
    }
}
#endif

#ifndef __EMSCRIPTEN__
// --- 2. OUTILS URL & HTTP ---
static int url_decode(const char *src, size_t src_len, char *dest, size_t max_len) {
    if (max_len == 0) return -1;
    size_t i = 0;
    size_t j = 0;
    while (j < src_len) {
        unsigned char value;
        if (src[j] == '%') {
            if (j + 2 >= src_len ||
                !isxdigit((unsigned char)src[j + 1]) ||
                !isxdigit((unsigned char)src[j + 2])) return -1;
            char hex[3] = { src[j + 1], src[j + 2], '\0' };
            value = (unsigned char)strtol(hex, NULL, 16);
            j += 3;
        } else if (src[j] == '+') {
            value = ' ';
            j++;
        } else {
            value = (unsigned char)src[j++];
        }
        if (value == '\0' || value < 0x20 || value == 0x7f ||
            i + 1 >= max_len) return -1;
        dest[i++] = (char)value;
    }
    dest[i] = '\0';
    return 0;
}

static int get_param(const char *query, const char *key, char *out, size_t max_len) {
    if (max_len == 0) return -1;
    out[0] = '\0';
    size_t key_len = strlen(key);
    const char *pos = query;
    int found = 0;
    while (*pos) {
        while (*pos == '?' || *pos == '&') pos++;
        if (!*pos || *pos == ' ' || *pos == '\r' || *pos == '\n') break;
        const char *end = strpbrk(pos, "& \r\n");
        if (!end) end = pos + strlen(pos);
        const char *equals = memchr(pos, '=', (size_t)(end - pos));
        if (equals && (size_t)(equals - pos) == key_len &&
            memcmp(pos, key, key_len) == 0) {
            if (found) return -1;
            found = 1;
            size_t len = (size_t)(end - equals - 1);
            if (url_decode(equals + 1, len, out, max_len) != 0) return -1;
        }
        pos = *end ? end + 1 : end;
    }
    return found ? 0 : 1;
}

static int parse_finite_number(const char *text, double fallback, double *value) {
    if (!text || !*text) {
        *value = fallback;
        return 0;
    }

    /* Reject hex floats and inf/nan literals that strtod would
       otherwise accept ("0x1p4", "inf"): API numbers are decimal. */
    const char *scan = text;
    while (*scan && isspace((unsigned char)*scan)) scan++;
    if (*scan == '+' || *scan == '-') scan++;
    if (!isdigit((unsigned char)*scan) &&
        !(*scan == '.' && isdigit((unsigned char)scan[1]))) return -1;
    if (scan[0] == '0' && (scan[1] == 'x' || scan[1] == 'X')) return -1;

    errno = 0;
    char *end = NULL;
    double parsed = strtod(text, &end);
    if (end == text || errno == ERANGE || !isfinite(parsed)) return -1;
    while (*end && isspace((unsigned char)*end)) end++;
    if (*end) return -1;
    *value = parsed;
    return 0;
}

static int parse_integer(const char *text, int fallback, int *value) {
    if (!text || !*text) {
        *value = fallback;
        return 0;
    }

    errno = 0;
    char *end = NULL;
    long parsed = strtol(text, &end, 10);
    if (end == text || errno == ERANGE || parsed < INT_MIN || parsed > INT_MAX) return -1;
    while (*end && isspace((unsigned char)*end)) end++;
    if (*end) return -1;
    *value = (int)parsed;
    return 0;
}

static void close_socket(socket_t socket_fd) {
#ifdef _WIN32
    closesocket(socket_fd);
#else
    close(socket_fd);
#endif
}

/* Close after an early error response when the client may still have
   unread request bytes in flight (oversized headers, unexpected
   body). Closing a socket with unread received data makes the kernel
   send RST, which can destroy the error response before the client
   reads it (observed: 413 replaced by connection reset). Half-close
   our side, drain what has already arrived, then close. */
static void close_socket_gracefully(socket_t socket_fd) {
    char drain[4096];
#ifdef _WIN32
    shutdown(socket_fd, SD_SEND);
    DWORD timeout_ms = 200;
    setsockopt(socket_fd, SOL_SOCKET, SO_RCVTIMEO,
               (const char *)&timeout_ms, sizeof(timeout_ms));
    size_t drained = 0;
    int received;
    while (drained < 262144 &&
           (received = recv(socket_fd, drain, sizeof(drain), 0)) > 0) {
        drained += (size_t)received;
    }
#else
    shutdown(socket_fd, SHUT_WR);
    size_t drained = 0;
    ssize_t received;
    while (drained < 262144 &&
           (received = recv(socket_fd, drain, sizeof(drain),
                            MSG_DONTWAIT)) > 0) {
        drained += (size_t)received;
    }
#endif
    close_socket(socket_fd);
}

static int set_client_timeouts(socket_t socket_fd) {
#ifdef _WIN32
    DWORD receive_timeout_ms = CLIENT_RECEIVE_TIMEOUT_SECONDS * 1000;
    DWORD send_timeout_ms = CLIENT_SEND_TIMEOUT_SECONDS * 1000;
    if (setsockopt(socket_fd, SOL_SOCKET, SO_RCVTIMEO,
            (const char *)&receive_timeout_ms, sizeof(receive_timeout_ms)) == SOCKET_ERROR ||
        setsockopt(socket_fd, SOL_SOCKET, SO_SNDTIMEO,
            (const char *)&send_timeout_ms, sizeof(send_timeout_ms)) == SOCKET_ERROR) return -1;
    return 0;
#else
    struct timeval receive_timeout = { CLIENT_RECEIVE_TIMEOUT_SECONDS, 0 };
    struct timeval send_timeout = { CLIENT_SEND_TIMEOUT_SECONDS, 0 };
    if (setsockopt(socket_fd, SOL_SOCKET, SO_RCVTIMEO,
            &receive_timeout, sizeof(receive_timeout)) == SOCKET_ERROR ||
        setsockopt(socket_fd, SOL_SOCKET, SO_SNDTIMEO,
            &send_timeout, sizeof(send_timeout)) == SOCKET_ERROR) return -1;
    return 0;
#endif
}

static int is_receive_timeout_error(void) {
#ifdef _WIN32
    return WSAGetLastError() == WSAETIMEDOUT;
#else
    return errno == EAGAIN || errno == EWOULDBLOCK;
#endif
}

static int is_interrupted_error(void) {
#ifdef _WIN32
    return WSAGetLastError() == WSAEINTR;
#else
    return errno == EINTR;
#endif
}

static int parse_request_line(const char *request, char *method, size_t method_capacity,
                              char *target, size_t target_capacity) {
    const char *line_end = strstr(request, "\r\n");
    if (!line_end) return -1;

    size_t line_length = (size_t)(line_end - request);
    const char *first_space = memchr(request, ' ', line_length);
    if (!first_space || first_space == request) return -1;
    const char *target_start = first_space + 1;
    const char *second_space = memchr(target_start, ' ',
        (size_t)(line_end - target_start));
    if (!second_space || second_space == target_start ||
        second_space + 1 == line_end ||
        memchr(second_space + 1, ' ', (size_t)(line_end - second_space - 1))) return -1;

    size_t method_length = (size_t)(first_space - request);
    size_t target_length = (size_t)(second_space - target_start);
    size_t version_length = (size_t)(line_end - second_space - 1);
    if (method_length >= method_capacity || target_length >= target_capacity ||
        version_length != 8 ||
        (memcmp(second_space + 1, "HTTP/1.1", 8) != 0 &&
         memcmp(second_space + 1, "HTTP/1.0", 8) != 0)) return -1;

    for (size_t i = 0; i < method_length; i++) {
        unsigned char ch = (unsigned char)request[i];
        if (ch <= 0x20 || ch >= 0x7f) return -1;
    }
    for (size_t i = 0; i < target_length; i++) {
        unsigned char ch = (unsigned char)target_start[i];
        if (ch <= 0x20 || ch >= 0x7f) return -1;
    }

    memcpy(method, request, method_length);
    method[method_length] = '\0';
    memcpy(target, target_start, target_length);
    target[target_length] = '\0';
    return 0;
}

static int ascii_header_name_equals(const char *name, size_t name_length,
                                    const char *expected) {
    size_t expected_length = strlen(expected);
    if (name_length != expected_length) return 0;
    for (size_t i = 0; i < name_length; i++) {
        if (tolower((unsigned char)name[i]) !=
            tolower((unsigned char)expected[i])) return 0;
    }
    return 1;
}

static int request_body_status(const char *request) {
    const char *request_line_end = strstr(request, "\r\n");
    const char *header_end = strstr(request, "\r\n\r\n");
    if (!request_line_end || !header_end) return -1;

    const char *line = request_line_end + 2;
    while (line < header_end) {
        const char *line_end = strstr(line, "\r\n");
        if (!line_end || line_end > header_end) return -1;
        const char *next_line = line_end + 2;
        const char *colon = memchr(line, ':', (size_t)(line_end - line));
        if (!colon || colon == line) return -1;

        size_t name_length = (size_t)(colon - line);
        const char *value = colon + 1;
        while (value < line_end && (*value == ' ' || *value == '\t')) value++;

        if (ascii_header_name_equals(line, name_length, "Transfer-Encoding")) {
            return value < line_end ? 1 : -1;
        }
        if (ascii_header_name_equals(line, name_length, "Content-Length")) {
            const char *value_end = line_end;
            while (value_end > value &&
                (value_end[-1] == ' ' || value_end[-1] == '\t')) value_end--;
            if (value == value_end) return -1;
            int has_nonzero_digit = 0;
            for (const char *digit = value; digit < value_end; digit++) {
                if (*digit < '0' || *digit > '9') return -1;
                if (*digit != '0') has_nonzero_digit = 1;
            }
            if (has_nonzero_digit) return 1;
        }
        line = next_line;
    }
    return 0;
}

/* Finds the first header with the given name; returns 1 and sets
   the value pointer/length to the trimmed value, or 0 if absent. */
static int get_header_value(const char *request, const char *name,
                            const char **value, size_t *value_length) {
    const char *request_line_end = strstr(request, "\r\n");
    const char *header_end = strstr(request, "\r\n\r\n");
    if (!request_line_end || !header_end) return 0;

    const char *line = request_line_end + 2;
    while (line < header_end) {
        const char *line_end = strstr(line, "\r\n");
        if (!line_end || line_end > header_end) return 0;
        const char *colon = memchr(line, ':', (size_t)(line_end - line));
        if (colon && colon != line &&
            ascii_header_name_equals(line, (size_t)(colon - line), name)) {
            const char *start = colon + 1;
            while (start < line_end && (*start == ' ' || *start == '\t')) start++;
            const char *end = line_end;
            while (end > start && (end[-1] == ' ' || end[-1] == '\t')) end--;
            *value = start;
            *value_length = (size_t)(end - start);
            return 1;
        }
        line = line_end + 2;
    }
    return 0;
}

static const char *get_allowed_api_origin(const char *request) {
    /* Exact-origin allowlist only (never "*"). The Pages origin is the
       production frontend; preview deployments
       (<hash>.c-math-plotter.pages.dev) intentionally do not get CORS
       access to the fallback API in phase 1. */
    static const char *const allowed_origins[] = {
        "https://c-math-plotter.pages.dev",
        "http://localhost:5500",
        "http://localhost:5501",
        "http://127.0.0.1:5500",
        "http://127.0.0.1:5501"
    };
    const char *value = NULL;
    size_t value_length = 0;
    if (!get_header_value(request, "Origin", &value, &value_length)) {
        return NULL;
    }
    for (size_t i = 0; i < sizeof(allowed_origins) / sizeof(allowed_origins[0]); i++) {
        size_t origin_length = strlen(allowed_origins[i]);
        if (value_length == origin_length &&
            memcmp(value, allowed_origins[i], origin_length) == 0) {
            return allowed_origins[i];
        }
    }
    return NULL;
}

static int send_all(socket_t socket_fd, const char *data, size_t length) {
    while (length > 0) {
        size_t chunk = length > INT_MAX ? INT_MAX : length;
#ifdef _WIN32
        int sent = send(socket_fd, data, (int)chunk, 0);
#else
#ifdef MSG_NOSIGNAL
        ssize_t sent = send(socket_fd, data, chunk, MSG_NOSIGNAL);
#else
        ssize_t sent = send(socket_fd, data, chunk, 0);
#endif
#endif
        if (sent < 0) {
#ifdef _WIN32
            if (WSAGetLastError() == WSAEINTR) continue;
#else
            if (errno == EINTR) continue;
#endif
            return -1;
        }
        if (sent == 0) return -1;
        data += sent;
        length -= (size_t)sent;
    }
    return 0;
}

static int get_server_port(int *port) {
    const char *value = getenv("PORT");
    if (!value || !*value) {
        *port = DEFAULT_PORT;
        return 0;
    }

    errno = 0;
    char *end = NULL;
    long parsed = strtol(value, &end, 10);
    if (errno == ERANGE || end == value || *end != '\0' || parsed < 1 || parsed > 65535) {
        fprintf(stderr, "Invalid PORT value: %s\n", value);
        return -1;
    }
    *port = (int)parsed;
    return 0;
}

/* Text response with optional CORS headers. cors_origin is the
   allowlisted Origin (or NULL); when set, ACAO + Vary: Origin are
   emitted on success and error responses alike so cross-origin
   fetch() sees the real HTTP status instead of a CORS failure.
   retry_after_seconds > 0 emits Retry-After (429/503). */
static int send_text_response_ex(socket_t client, const char *status,
                                 const char *body, const char *cors_origin,
                                 int retry_after_seconds) {
    char cors_header[128] = "";
    char retry_header[48] = "";
    if (cors_origin) {
        snprintf(cors_header, sizeof(cors_header),
                 "Access-Control-Allow-Origin: %s\r\n", cors_origin);
    }
    if (retry_after_seconds > 0) {
        snprintf(retry_header, sizeof(retry_header),
                 "Retry-After: %d\r\n", retry_after_seconds);
    }
    char header[2048];
    int header_length = snprintf(header, sizeof(header),
        "HTTP/1.1 %s\r\n"
        "Content-Type: text/plain; charset=utf-8\r\n"
        "Content-Length: %zu\r\n"
        SECURITY_HEADERS
        "%s"
        "Vary: Origin\r\n"
        "%s"
        "%s"
        "Cache-Control: no-cache, must-revalidate\r\n"
        "Connection: close\r\n\r\n",
        status, strlen(body), cors_header,
        strncmp(status, "405", 3) == 0 ? "Allow: GET, HEAD\r\n" : "",
        retry_header);
    if (header_length < 0 || (size_t)header_length >= sizeof(header)) return -1;
    if (send_all(client, header, (size_t)header_length) != 0) return -1;
    return send_all(client, body, strlen(body));
}

static int send_text_response(socket_t client, const char *status,
                              const char *body) {
    return send_text_response_ex(client, status, body, NULL,
                                 strncmp(status, "503", 3) == 0 ? 1 : 0);
}

static int append_format(char *buffer, size_t capacity, size_t *offset,
                         const char *format, ...) {
    if (*offset >= capacity) return -1;
    va_list args;
    va_start(args, format);
    int written = vsnprintf(buffer + *offset, capacity - *offset, format, args);
    va_end(args);
    if (written < 0 || (size_t)written >= capacity - *offset) return -1;
    *offset += (size_t)written;
    return 0;
}

static int append_json_number(char *buffer, size_t capacity, size_t *offset, double value) {
    return isfinite(value)
        ? append_format(buffer, capacity, offset, "%.10g", value)
        : append_format(buffer, capacity, offset, "null");
}

static int build_sequence_response(char *buffer, size_t capacity, size_t *response_length,
                                  const char *expr, const char *type,
                                  int nmin, int nmax, int eval_n, double u0,
                                  double a, double b, int angle_degrees,
                                  const char *cors_origin) {
    double values[500];
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    int first_n;
    int term_count;
    double eval_u;

    if (strcmp(type, "explicit") == 0) {
        long long count = (long long)nmax - (long long)nmin + 1;
        if (count < 1 || count > 500) return -1;
        first_n = nmin;
        term_count = (int)count;
        for (int i = 0; i < term_count; i++) {
            int n = (int)((long long)nmin + i);
            values[i] = eval_compiled(&prog, (double)n, a, b);
        }
        eval_u = eval_compiled(&prog, (double)eval_n, a, b);
    } else {
        if (nmax < 0 || nmax >= 500 || eval_n < 0 || eval_n > nmax) return -1;
        first_n = 0;
        term_count = nmax + 1;
        values[0] = u0;
        for (int i = 1; i < term_count; i++) {
            /* Once a term is undefined/infinite the recurrence is
               undefined from there on; do not let IEEE arithmetic
               resurrect it (1/u with u0=0: inf, then 1/inf=0). */
            values[i] = isfinite(values[i - 1])
                ? eval_compiled(&prog, values[i - 1], a, b)
                : NAN;
        }
        eval_u = values[eval_n];
    }

    size_t offset = 0;
    if (append_format(buffer, capacity, &offset,
            "HTTP/1.1 200 OK\r\n"
            "Content-Type: application/json\r\n"
            SECURITY_HEADERS
            "%s%s%s"
            "Vary: Origin\r\n"
            "Cache-Control: no-cache, must-revalidate\r\n"
            "Connection: close\r\n\r\n"
            "{\"type\":\"%s\",\"terms\":[",
            cors_origin ? "Access-Control-Allow-Origin: " : "",
            cors_origin ? cors_origin : "",
            cors_origin ? "\r\n" : "",
            type) != 0) return -1;

    for (int i = 0; i < term_count; i++) {
        int n = first_n + i;
        if ((i > 0 && append_format(buffer, capacity, &offset, ",") != 0) ||
            append_format(buffer, capacity, &offset, "{\"n\":%d,\"u\":", n) != 0 ||
            append_json_number(buffer, capacity, &offset, values[i]) != 0 ||
            append_format(buffer, capacity, &offset, "}") != 0) return -1;
    }

    if (append_format(buffer, capacity, &offset, "],\"last\":") != 0 ||
        append_json_number(buffer, capacity, &offset, values[term_count - 1]) != 0 ||
        append_format(buffer, capacity, &offset, ",\"evalN\":%d,\"evalU\":", eval_n) != 0 ||
        append_json_number(buffer, capacity, &offset, eval_u) != 0 ||
        append_format(buffer, capacity, &offset, "}") != 0) return -1;

    *response_length = offset;
    return 0;
}

static int handle_sequence_request(socket_t client, const char *query,
                                   char *buffer, size_t capacity,
                                   const char *cors_origin) {
    char expr[MAX_EXPRESSION_LENGTH + 1], type[16], nmin_s[32], nmax_s[32], eval_n_s[32];
    char u0_s[32], a_s[32], b_s[32], angle_s[8];
    double u0, parameter_a, parameter_b;
    int nmin, nmax, eval_n;

    if (get_param(query, "expr", expr, sizeof(expr)) < 0 ||
        get_param(query, "type", type, sizeof(type)) < 0 ||
        get_param(query, "nmin", nmin_s, sizeof(nmin_s)) < 0 ||
        get_param(query, "nmax", nmax_s, sizeof(nmax_s)) < 0 ||
        get_param(query, "evalN", eval_n_s, sizeof(eval_n_s)) < 0 ||
        get_param(query, "u0", u0_s, sizeof(u0_s)) < 0 ||
        get_param(query, "a", a_s, sizeof(a_s)) < 0 ||
        get_param(query, "b", b_s, sizeof(b_s)) < 0 ||
        get_param(query, "angle", angle_s, sizeof(angle_s)) < 0 ||
        !expr[0] ||
        (strcmp(type, "explicit") != 0 && strcmp(type, "recursive") != 0) ||
        parse_integer(nmin_s, 0, &nmin) != 0 ||
        parse_integer(nmax_s, 20, &nmax) != 0 ||
        parse_integer(eval_n_s, nmax, &eval_n) != 0 ||
        parse_finite_number(u0_s, 0.0, &u0) != 0 ||
        parse_finite_number(a_s, 1.0, &parameter_a) != 0 ||
        parse_finite_number(b_s, 1.0, &parameter_b) != 0 ||
        (angle_s[0] != '\0' && strcmp(angle_s, "rad") != 0 &&
         strcmp(angle_s, "deg") != 0)) {
        return send_text_response_ex(client, "400 Bad Request",
            "Invalid sequence parameters\n", cors_origin, 0);
    }

    size_t response_length;
    if (build_sequence_response(buffer, capacity, &response_length, expr, type,
            nmin, nmax, eval_n, u0, parameter_a, parameter_b,
            strcmp(angle_s, "deg") == 0, cors_origin) != 0) {
        return send_text_response_ex(client, "400 Bad Request",
            "Sequence range exceeds 500 terms\n", cors_origin, 0);
    }
    return send_all(client, buffer, response_length);
}

static int build_plot_response(char *buffer, size_t capacity, size_t *response_length,
                               const char *expr, double xmin, double xmax, double xval,
                               double int_min, double int_max, double a, double b,
                               int angle_degrees, int value_only,
                               const char *cors_origin) {
    size_t offset = 0;
    CompiledExpr prog;
    compile_expression(expr, angle_degrees, &prog);
    double yval = eval_compiled(&prog, xval, a, b);
    if (append_format(buffer, capacity, &offset,
        "HTTP/1.1 200 OK\r\n"
        "Content-Type: application/json\r\n"
        SECURITY_HEADERS
        "%s%s%s"
        "Vary: Origin\r\n"
        "Cache-Control: no-cache, must-revalidate\r\n"
        "Connection: close\r\n\r\n"
        "{\"xval\":%.10g,\"yval\":",
        cors_origin ? "Access-Control-Allow-Origin: " : "",
        cors_origin ? cors_origin : "",
        cors_origin ? "\r\n" : "",
        xval) != 0) return -1;

    if (append_format(buffer, capacity, &offset, isfinite(yval) ? "%.10g" : "null", yval) != 0) return -1;
    if (value_only) {
        if (append_format(buffer, capacity, &offset, "}") != 0) return -1;
        *response_length = offset;
        return 0;
    }

    double derivative = derivative_compiled(&prog, xval, a, b);
    double second_derivative = second_derivative_compiled(&prog, xval, a, b);
    double integral = integrate_compiled(&prog, int_min, int_max, a, b);
    if (append_format(buffer, capacity, &offset,
            ",\"intMin\":%.10g,\"intMax\":%.10g,\"derivative\":",
            int_min, int_max) != 0 ||
        append_format(buffer, capacity, &offset, isfinite(derivative) ? "%.10g" : "null", derivative) != 0 ||
        append_format(buffer, capacity, &offset, ",\"secondDerivative\":") != 0 ||
        append_format(buffer, capacity, &offset,
            isfinite(second_derivative) ? "%.10g" : "null", second_derivative) != 0 ||
        append_format(buffer, capacity, &offset, ",\"integral\":") != 0 ||
        append_format(buffer, capacity, &offset, isfinite(integral) ? "%.10g" : "null", integral) != 0 ||
        append_format(buffer, capacity, &offset, ",\"points\":[") != 0) return -1;

    const int steps = 500;
    const double dx = (xmax - xmin) / steps;
    for (int i = 0; i <= steps; i++) {
        double cx = xmin + i * dx;
        double cy = eval_compiled(&prog, cx, a, b);
        if ((i > 0 && append_format(buffer, capacity, &offset, ",") != 0) ||
            (isfinite(cx)
                ? (isfinite(cy)
                    ? append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":%.10g}", cx, cy)
                    : append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":null}", cx))
                : append_format(buffer, capacity, &offset,
                    "{\"x\":null,\"y\":null}")) != 0) return -1;
    }
    if (append_format(buffer, capacity, &offset, "],\"derivativePoints\":[") != 0) return -1;

    for (int i = 0; i <= steps; i++) {
        double cx = xmin + i * dx;
        double cy = derivative_compiled(&prog, cx, a, b);
        if ((i > 0 && append_format(buffer, capacity, &offset, ",") != 0) ||
            (isfinite(cx)
                ? (isfinite(cy)
                    ? append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":%.10g}", cx, cy)
                    : append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":null}", cx))
                : append_format(buffer, capacity, &offset,
                    "{\"x\":null,\"y\":null}")) != 0) return -1;
    }
    if (append_format(buffer, capacity, &offset, "],\"secondDerivativePoints\":[") != 0) return -1;

    for (int i = 0; i <= steps; i++) {
        double cx = xmin + i * dx;
        double cy = second_derivative_compiled(&prog, cx, a, b);
        if ((i > 0 && append_format(buffer, capacity, &offset, ",") != 0) ||
            (isfinite(cx)
                ? (isfinite(cy)
                    ? append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":%.10g}", cx, cy)
                    : append_format(buffer, capacity, &offset,
                        "{\"x\":%.10g,\"y\":null}", cx))
                : append_format(buffer, capacity, &offset,
                    "{\"x\":null,\"y\":null}")) != 0) return -1;
    }
    if (append_format(buffer, capacity, &offset, "]}") != 0) return -1;
    *response_length = offset;
    return 0;
}

static int serve_static_file(socket_t client, const char *filename, const char *content_type,
                             const char *cache_control, const char *cors_origin,
                             int head_only) {
    FILE *file = fopen(filename, "rb");
    if (!file) {
        return send_text_response_ex(client, "404 Not Found", "Not Found\n",
                                     cors_origin, 0);
    }
    if (fseek(file, 0, SEEK_END) != 0) {
        fclose(file);
        return send_text_response_ex(client, "500 Internal Server Error",
                                     "Unable to read file\n", cors_origin, 0);
    }

    long file_size = ftell(file);
    if (file_size < 0 || fseek(file, 0, SEEK_SET) != 0) {
        fclose(file);
        return send_text_response_ex(client, "500 Internal Server Error",
                                     "Unable to read file\n", cors_origin, 0);
    }

    char cors_header[128] = "";
    if (cors_origin) {
        snprintf(cors_header, sizeof(cors_header),
                 "Access-Control-Allow-Origin: %s\r\n", cors_origin);
    }
    char header[2048];
    int header_length = snprintf(header, sizeof(header),
        "HTTP/1.1 200 OK\r\n"
        "Content-Type: %s\r\n"
        "Content-Length: %ld\r\n"
        "Cache-Control: %s\r\n"
        SECURITY_HEADERS
        "%s"
        "Vary: Origin\r\n"
        "Connection: close\r\n\r\n",
        content_type, file_size, cache_control, cors_header);
    if (header_length < 0 || (size_t)header_length >= sizeof(header) ||
        send_all(client, header, (size_t)header_length) != 0) {
        fclose(file);
        return -1;
    }

    if (head_only) {
        fclose(file);
        return 0;
    }
    char buffer[8192];
    size_t bytes_read;
    int result = 0;
    while ((bytes_read = fread(buffer, 1, sizeof(buffer), file)) > 0) {
        if (send_all(client, buffer, bytes_read) != 0) {
            result = -1;
            break;
        }
    }
    if (ferror(file)) result = -1;
    fclose(file);
    return result;
}



// --- 2b. RATE LIMITING PER IP ---
/* Token bucket per client IP plus a concurrent-API cap, checked in
   the handler right after the request line is parsed and before any
   static/API work. /health is exempt (Render health checks, cron
   ping). The table is fixed-size with TTL/LRU eviction, so spoofed
   or rotating IPs cannot grow memory without bound. */

typedef struct {
    char key[46];
    double tokens;
    double last_refill;
    double last_seen;
    int api_in_flight;
    int occupied;
} RateLimitEntry;

static RateLimitEntry rate_limit_table[RATE_LIMIT_TABLE_SIZE];
#ifdef _WIN32
static CRITICAL_SECTION rate_limit_mutex;
#else
static pthread_mutex_t rate_limit_mutex;
#endif

static void rate_limit_lock(void) {
#ifdef _WIN32
    EnterCriticalSection(&rate_limit_mutex);
#else
    pthread_mutex_lock(&rate_limit_mutex);
#endif
}

static void rate_limit_unlock(void) {
#ifdef _WIN32
    LeaveCriticalSection(&rate_limit_mutex);
#else
    pthread_mutex_unlock(&rate_limit_mutex);
#endif
}

static double monotonic_seconds(void) {
#ifdef _WIN32
    return (double)GetTickCount64() / 1000.0;
#else
    struct timespec ts;
    if (clock_gettime(CLOCK_MONOTONIC, &ts) != 0) return (double)time(NULL);
    return (double)ts.tv_sec + (double)ts.tv_nsec / 1e9;
#endif
}

static unsigned rate_limit_hash(const char *key) {
    unsigned hash = 2166136261u;
    while (*key) {
        hash ^= (unsigned char)*key++;
        hash *= 16777619u;
    }
    return hash;
}

/* Caller holds rate_limit_mutex. Finds or creates the entry for key,
   evicting the least-recently-seen idle entry when the table is full.
   Returns NULL only if every entry has API work in flight (bounded
   by the pool, so unreachable with a 1024-entry table); the caller
   fails open rather than taking the site down. */
static RateLimitEntry *rate_limit_entry(const char *key, double now) {
    unsigned start = rate_limit_hash(key) % RATE_LIMIT_TABLE_SIZE;
    RateLimitEntry *evict_candidate = NULL;
    for (int probe = 0; probe < RATE_LIMIT_TABLE_SIZE; probe++) {
        RateLimitEntry *entry =
            &rate_limit_table[(start + probe) % RATE_LIMIT_TABLE_SIZE];
        if (entry->occupied && strcmp(entry->key, key) == 0) {
            return entry;
        }
        if (!entry->occupied) {
            memset(entry, 0, sizeof(*entry));
            snprintf(entry->key, sizeof(entry->key), "%s", key);
            entry->tokens = RATE_LIMIT_BURST_TOKENS;
            entry->last_refill = now;
            entry->last_seen = now;
            entry->occupied = 1;
            return entry;
        }
        if (entry->api_in_flight == 0 &&
            (!evict_candidate ||
             entry->last_seen < evict_candidate->last_seen)) {
            evict_candidate = entry;
            /* No early exit: the key may still exist further along
               the probe chain, and duplicating it would split its
               bucket. TTL-expired entries simply win as LRU. */
        }
    }
    if (!evict_candidate) return NULL;
    memset(evict_candidate, 0, sizeof(*evict_candidate));
    snprintf(evict_candidate->key, sizeof(evict_candidate->key), "%s", key);
    evict_candidate->tokens = RATE_LIMIT_BURST_TOKENS;
    evict_candidate->last_refill = now;
    evict_candidate->last_seen = now;
    evict_candidate->occupied = 1;
    return evict_candidate;
}

/* Returns 0 when the request may proceed (setting *acquired_api when
   an API concurrency slot was taken and must be released), or -1 with
   *retry_after_seconds set when it must be answered 429. */
static int rate_limit_check(const char *client_ip, int is_api,
                            int *retry_after_seconds, int *acquired_api) {
    *acquired_api = 0;
    *retry_after_seconds = 1;
    double now = monotonic_seconds();
    rate_limit_lock();
    RateLimitEntry *entry = rate_limit_entry(client_ip, now);
    if (!entry) {
        rate_limit_unlock();
        return 0;
    }
    double elapsed = now - entry->last_refill;
    if (elapsed > 0) {
        entry->tokens += elapsed * RATE_LIMIT_REFILL_PER_SECOND;
        if (entry->tokens > RATE_LIMIT_BURST_TOKENS) {
            entry->tokens = RATE_LIMIT_BURST_TOKENS;
        }
        entry->last_refill = now;
    }
    entry->last_seen = now;
    if (is_api && entry->api_in_flight >= RATE_LIMIT_MAX_CONCURRENT_API) {
        rate_limit_unlock();
        return -1;
    }
    if (entry->tokens < 1.0) {
        double wait = (1.0 - entry->tokens) / RATE_LIMIT_REFILL_PER_SECOND;
        *retry_after_seconds = (int)ceil(wait);
        if (*retry_after_seconds < 1) *retry_after_seconds = 1;
        rate_limit_unlock();
        return -1;
    }
    entry->tokens -= 1.0;
    if (is_api) {
        entry->api_in_flight++;
        *acquired_api = 1;
    }
    rate_limit_unlock();
    return 0;
}

static void rate_limit_release_api(const char *client_ip) {
    rate_limit_lock();
    unsigned start = rate_limit_hash(client_ip) % RATE_LIMIT_TABLE_SIZE;
    for (int probe = 0; probe < RATE_LIMIT_TABLE_SIZE; probe++) {
        RateLimitEntry *entry =
            &rate_limit_table[(start + probe) % RATE_LIMIT_TABLE_SIZE];
        if (!entry->occupied) break;
        if (strcmp(entry->key, client_ip) == 0) {
            if (entry->api_in_flight > 0) entry->api_in_flight--;
            entry->last_seen = monotonic_seconds();
            break;
        }
    }
    rate_limit_unlock();
}

static int parse_ipv4_octets(const char *text, unsigned octets[4]) {
    const char *cursor = text;
    for (int i = 0; i < 4; i++) {
        if (!isdigit((unsigned char)*cursor)) return -1;
        unsigned value = 0;
        int digits = 0;
        while (isdigit((unsigned char)*cursor)) {
            value = value * 10 + (unsigned)(*cursor - '0');
            if (value > 255 || ++digits > 3) return -1;
            cursor++;
        }
        octets[i] = value;
        if (i < 3) {
            if (*cursor != '.') return -1;
            cursor++;
        }
    }
    return *cursor == '\0' ? 0 : -1;
}

static int peer_is_private_or_loopback(const char *peer_ip) {
    unsigned octets[4];
    if (parse_ipv4_octets(peer_ip, octets) != 0) return 0;
    return octets[0] == 10 || octets[0] == 127 ||
           (octets[0] == 172 && octets[1] >= 16 && octets[1] <= 31) ||
           (octets[0] == 192 && octets[1] == 168);
}

/* Validates an IP literal (v4 or v6) and writes its canonical form. */
static int canonicalize_ip(const char *value, size_t value_length,
                           char *out, size_t out_capacity) {
    char text[64];
    if (value_length == 0 || value_length >= sizeof(text)) return -1;
    memcpy(text, value, value_length);
    text[value_length] = '\0';
    unsigned char address[16];
#ifdef _WIN32
    if (InetPtonA(AF_INET, text, address) == 1) {
        return InetNtopA(AF_INET, address, out, out_capacity) ? 0 : -1;
    }
    if (InetPtonA(AF_INET6, text, address) == 1) {
        return InetNtopA(AF_INET6, address, out, out_capacity) ? 0 : -1;
    }
    return -1;
#else
    if (inet_pton(AF_INET, text, address) == 1) {
        return inet_ntop(AF_INET, address, out, (socklen_t)out_capacity)
            ? 0 : -1;
    }
    if (inet_pton(AF_INET6, text, address) == 1) {
        return inet_ntop(AF_INET6, address, out, (socklen_t)out_capacity)
            ? 0 : -1;
    }
    return -1;
#endif
}

/* Resolves the rate-limit key for a request.
   On Render the socket peer is a private proxy address and the real
   client IP arrives in CF-Connecting-IP / True-Client-IP, which the
   Cloudflare edge in front of Render sets/overwrites (a client cannot
   forge them through the edge). X-Forwarded-For is deliberately NOT
   used: Render appends to whatever the client sent, so its leftmost
   entry is client-forgeable and its rightmost is a shared Cloudflare
   edge address. Forwarded headers are only trusted when the peer is
   a private/loopback proxy; a directly-connected public peer is keyed
   by its own address, so header spoofing gains nothing there. */
static void resolve_client_ip(const char *request, const char *peer_ip,
                              char *out, size_t out_capacity) {
    snprintf(out, out_capacity, "%s", peer_ip);
    if (!peer_is_private_or_loopback(peer_ip)) return;
    static const char *const forwarded_headers[] = {
        "CF-Connecting-IP", "True-Client-IP"
    };
    for (size_t i = 0;
         i < sizeof(forwarded_headers) / sizeof(forwarded_headers[0]); i++) {
        const char *value = NULL;
        size_t value_length = 0;
        char canonical[46];
        if (get_header_value(request, forwarded_headers[i],
                             &value, &value_length) &&
            canonicalize_ip(value, value_length,
                            canonical, sizeof(canonical)) == 0) {
            snprintf(out, out_capacity, "%s", canonical);
            return;
        }
    }
}

// --- 3. POOL DE THREADS (anti-slowloris) ---
/* The accept loop only enqueues sockets; WORKER_THREAD_COUNT workers
   each own a private 2 MB response buffer and handle one connection
   at a time. All request state (buffers, CompiledExpr) is per-call
   stack/heap, and the only shared mutable state is this queue,
   guarded by its mutex. Socket timeouts (SO_RCVTIMEO/SO_SNDTIMEO,
   see set_client_timeouts) plus the request deadline bound how long
   a trickling client can hold a worker. */
static void handle_client(socket_t client, char *response,
                          const char *peer_ip);

typedef struct {
    socket_t socket;
    char peer_ip[46];
} QueuedConnection;

typedef struct {
    QueuedConnection connections[CONNECTION_QUEUE_CAPACITY];
    int head;
    int tail;
    int count;
#ifdef _WIN32
    CRITICAL_SECTION mutex;
    CONDITION_VARIABLE available;
#else
    pthread_mutex_t mutex;
    pthread_cond_t available;
#endif
} ConnectionQueue;

static ConnectionQueue connection_queue;

static void queue_lock(void) {
#ifdef _WIN32
    EnterCriticalSection(&connection_queue.mutex);
#else
    pthread_mutex_lock(&connection_queue.mutex);
#endif
}

static void queue_unlock(void) {
#ifdef _WIN32
    LeaveCriticalSection(&connection_queue.mutex);
#else
    pthread_mutex_unlock(&connection_queue.mutex);
#endif
}

/* Returns 0 when queued, -1 when the queue is full. */
static int queue_try_push(socket_t client, const char *peer_ip) {
    queue_lock();
    if (connection_queue.count >= CONNECTION_QUEUE_CAPACITY) {
        queue_unlock();
        return -1;
    }
    connection_queue.connections[connection_queue.tail].socket = client;
    snprintf(connection_queue.connections[connection_queue.tail].peer_ip,
             sizeof(connection_queue.connections[0].peer_ip),
             "%s", peer_ip);
    connection_queue.tail = (connection_queue.tail + 1) % CONNECTION_QUEUE_CAPACITY;
    connection_queue.count++;
#ifdef _WIN32
    WakeConditionVariable(&connection_queue.available);
#else
    pthread_cond_signal(&connection_queue.available);
#endif
    queue_unlock();
    return 0;
}

static QueuedConnection queue_pop(void) {
    queue_lock();
    while (connection_queue.count == 0) {
#ifdef _WIN32
        SleepConditionVariableCS(&connection_queue.available,
                                 &connection_queue.mutex, INFINITE);
#else
        pthread_cond_wait(&connection_queue.available, &connection_queue.mutex);
#endif
    }
    QueuedConnection connection =
        connection_queue.connections[connection_queue.head];
    connection_queue.head = (connection_queue.head + 1) % CONNECTION_QUEUE_CAPACITY;
    connection_queue.count--;
    queue_unlock();
    return connection;
}

static void worker_loop(void) {
    /* One private response buffer per worker, reused across requests. */
    char *response = (char *)malloc(RESPONSE_BUFFER_SIZE);
    if (!response) {
        fprintf(stderr, "Worker unable to allocate response buffer.\n");
        return;
    }
    while (1) {
        QueuedConnection connection = queue_pop();
        handle_client(connection.socket, response, connection.peer_ip);
    }
}

#ifdef _WIN32
static DWORD WINAPI worker_main(LPVOID argument) {
    (void)argument;
    worker_loop();
    return 0;
}
#else
static void *worker_main(void *argument) {
    (void)argument;
    worker_loop();
    return NULL;
}
#endif

/* Starts the pool; returns how many workers are running. */
static int start_worker_threads(void) {
#ifdef _WIN32
    InitializeCriticalSection(&connection_queue.mutex);
    InitializeConditionVariable(&connection_queue.available);
    InitializeCriticalSection(&rate_limit_mutex);
#else
    pthread_mutex_init(&connection_queue.mutex, NULL);
    pthread_cond_init(&connection_queue.available, NULL);
    pthread_mutex_init(&rate_limit_mutex, NULL);
#endif
    int started = 0;
    for (int i = 0; i < WORKER_THREAD_COUNT; i++) {
#ifdef _WIN32
        HANDLE thread = CreateThread(NULL, WORKER_STACK_SIZE, worker_main,
                                     NULL, 0, NULL);
        if (!thread) break;
        CloseHandle(thread);
        started++;
#else
        pthread_attr_t attributes;
        pthread_attr_init(&attributes);
        pthread_attr_setstacksize(&attributes, WORKER_STACK_SIZE);
        pthread_attr_setdetachstate(&attributes, PTHREAD_CREATE_DETACHED);
        pthread_t thread;
        int result = pthread_create(&thread, &attributes, worker_main, NULL);
        pthread_attr_destroy(&attributes);
        if (result != 0) break;
        started++;
#endif
    }
    return started;
}

/* Queue-full rejection: answer 503 immediately instead of letting the
   connection hang. A 1 s send timeout keeps a non-reading client from
   stalling the accept loop. */
static void reject_connection(socket_t client) {
#ifdef _WIN32
    DWORD send_timeout_ms = 1000;
    setsockopt(client, SOL_SOCKET, SO_SNDTIMEO,
               (const char *)&send_timeout_ms, sizeof(send_timeout_ms));
#else
    struct timeval send_timeout = { 1, 0 };
    setsockopt(client, SOL_SOCKET, SO_SNDTIMEO,
               &send_timeout, sizeof(send_timeout));
#endif
    (void)send_text_response(client, "503 Service Unavailable",
                             "Server busy, please retry\n");
    close_socket_gracefully(client);
}

/* Handles one connection end to end and closes it. Runs on a worker
   thread; `response` is that worker's private buffer. */
static void handle_client(socket_t client, char *response,
                          const char *peer_ip) {
    if (set_client_timeouts(client) != 0) {
        fprintf(stderr, "Unable to set client socket timeouts.\n");
        close_socket(client);
        return;
    }

    char req[MAX_HTTP_REQUEST_SIZE + 1] = {0};
    size_t request_length = 0;
    int headers_complete = 0;
    int request_timed_out = 0;
    int request_has_nul = 0;
    time_t request_deadline = time(NULL) + CLIENT_REQUEST_TIMEOUT_SECONDS;
    while (request_length < MAX_HTTP_REQUEST_SIZE) {
        time_t now = time(NULL);
        if (now != (time_t)-1 && now >= request_deadline) {
            request_timed_out = 1;
            break;
        }

        size_t remaining = MAX_HTTP_REQUEST_SIZE - request_length;
#ifdef _WIN32
        int received = recv(client, req + request_length, (int)remaining, 0);
#else
        ssize_t received = recv(client, req + request_length, remaining, 0);
#endif
        if (received < 0) {
            if (is_interrupted_error()) continue;
            if (is_receive_timeout_error()) request_timed_out = 1;
            break;
        }
        if (received == 0) break;
        if (memchr(req + request_length, '\0', (size_t)received)) {
            request_has_nul = 1;
            break;
        }
        request_length += (size_t)received;
        req[request_length] = '\0';
        if (strstr(req, "\r\n\r\n")) {
            headers_complete = 1;
            break;
        }
    }

    const char *cors_origin = get_allowed_api_origin(req);
    if (request_has_nul) {
        send_text_response_ex(client, "400 Bad Request", "Bad Request\n",
                              cors_origin, 0);
        close_socket_gracefully(client);
        return;
    }
    const char *header_end = strstr(req, "\r\n\r\n");
    if (header_end &&
        (size_t)(header_end - req) + 4 < request_length) {
        send_text_response_ex(client, "400 Bad Request",
                              "Request body not supported\n", cors_origin, 0);
        close_socket_gracefully(client);
        return;
    }
    if (!headers_complete) {
        if (request_length >= MAX_HTTP_REQUEST_SIZE) {
            send_text_response_ex(client, "413 Content Too Large",
                                  "Request too large\n", cors_origin, 0);
        } else if (request_timed_out) {
            send_text_response_ex(client, "408 Request Timeout",
                                  "Request timed out\n", cors_origin, 0);
        } else if (request_length > 0) {
            send_text_response_ex(client, "400 Bad Request", "Bad Request\n",
                                  cors_origin, 0);
        }
        close_socket_gracefully(client);
        return;
    }

    char method[16];
    char request_path[4096];
    if (parse_request_line(req, method, sizeof(method),
            request_path, sizeof(request_path)) != 0) {
        send_text_response_ex(client, "400 Bad Request", "Bad Request\n",
                              cors_origin, 0);
        close_socket(client);
        return;
    }
    char *query_start = strchr(request_path, '?');
    if (query_start) {
        *query_start = '\0';
        query_start++;
    }

    /* Rate limiting: every non-health request costs one token from
       the client IP's bucket; API requests also take a concurrency
       slot, released after the response is built/sent. Checked here,
       before static file I/O or plotting work. */
    char client_ip[46];
    resolve_client_ip(req, peer_ip, client_ip, sizeof(client_ip));
    int is_head = strcmp(method, "HEAD") == 0;
    int is_health = (strcmp(method, "GET") == 0 || is_head) &&
                    strcmp(request_path, "/health") == 0;
    int is_api = strcmp(method, "GET") == 0 &&
                 (strcmp(request_path, "/plot") == 0 ||
                  strcmp(request_path, "/sequence") == 0);
    int acquired_api = 0;
    if (!is_health) {
        int retry_after = 1;
        if (rate_limit_check(client_ip, is_api, &retry_after,
                             &acquired_api) != 0) {
            send_text_response_ex(client, "429 Too Many Requests",
                                  "Too Many Requests\n", cors_origin,
                                  retry_after);
            close_socket(client);
            return;
        }
    }

    if (request_body_status(req) != 0) {
        if (acquired_api) rate_limit_release_api(client_ip);
        send_text_response_ex(client, "400 Bad Request",
                              "Request body not supported\n", cors_origin, 0);
        close_socket_gracefully(client);
        return;
    }

    /* CORS preflight for the API routes (simple GETs never trigger
       one, but answer correctly if a future header does). */
    if (strcmp(method, "OPTIONS") == 0 &&
        (strcmp(request_path, "/plot") == 0 ||
         strcmp(request_path, "/sequence") == 0) && cors_origin) {
        char options_header[2048];
        int olen = snprintf(options_header, sizeof(options_header),
            "HTTP/1.1 204 No Content\r\n"
            "Content-Length: 0\r\n"
            SECURITY_HEADERS
            "Access-Control-Allow-Origin: %s\r\n"
            "Access-Control-Allow-Methods: GET\r\n"
            "Access-Control-Allow-Headers: Content-Type\r\n"
            "Access-Control-Max-Age: 86400\r\n"
            "Vary: Origin\r\n"
            "Allow: GET, OPTIONS\r\n"
            "Cache-Control: no-cache, must-revalidate\r\n"
            "Connection: close\r\n\r\n",
            cors_origin);
        if (olen > 0 && (size_t)olen < sizeof(options_header)) {
            (void)send_all(client, options_header, (size_t)olen);
        }
        close_socket(client);
        return;
    }

    if (strcmp(method, "GET") != 0 && !is_head) {
        send_text_response_ex(client, "405 Method Not Allowed",
                              "Method Not Allowed\n", cors_origin, 0);
        close_socket(client);
        return;
    }

    const char *static_filename = NULL;
    const char *static_content_type = NULL;
    if (strcmp(request_path, "/") == 0 || strcmp(request_path, "/index.html") == 0) {
        static_filename = "index.html";
        static_content_type = "text/html; charset=utf-8";
    } else if (strcmp(request_path, "/style.css") == 0) {
        static_filename = "style.css";
        static_content_type = "text/css; charset=utf-8";
    } else if (strcmp(request_path, "/script.js") == 0) {
        static_filename = "script.js";
        static_content_type = "text/javascript; charset=utf-8";
    } else if (strcmp(request_path, "/wasm_loader.js") == 0) {
        static_filename = "wasm_loader.js";
        static_content_type = "text/javascript; charset=utf-8";
    } else if (strcmp(request_path, "/wasm_engine.js") == 0) {
        static_filename = "wasm_engine.js";
        static_content_type = "application/javascript; charset=utf-8";
    } else if (strcmp(request_path, "/wasm_engine.wasm") == 0) {
        static_filename = "wasm_engine.wasm";
        static_content_type = "application/wasm";
    } else if (strcmp(request_path, "/favicon.png") == 0) {
        static_filename = "favicon.png";
        static_content_type = "image/png";
    } else if (strcmp(request_path, "/robots.txt") == 0) {
        static_filename = "robots.txt";
        static_content_type = "text/plain; charset=utf-8";
    } else if (strcmp(request_path, "/sitemap.xml") == 0) {
        static_filename = "sitemap.xml";
        static_content_type = "application/xml; charset=utf-8";
    } else if (strcmp(request_path, "/manifest.webmanifest") == 0) {
        static_filename = "manifest.webmanifest";
        static_content_type = "application/manifest+json; charset=utf-8";
    }
    if (static_filename) {
        const char *cache_control = strcmp(static_filename, "index.html") == 0 ||
                strcmp(static_filename, "robots.txt") == 0 ||
                strcmp(static_filename, "sitemap.xml") == 0 ||
                strcmp(static_filename, "manifest.webmanifest") == 0 ||
                strcmp(static_filename, "wasm_loader.js") == 0 ||
                strcmp(static_filename, "wasm_engine.js") == 0 ||
                strcmp(static_filename, "wasm_engine.wasm") == 0
            ? "no-cache, must-revalidate"
            : "public, max-age=31536000, immutable";
        (void)serve_static_file(client, static_filename, static_content_type,
                                cache_control, cors_origin, is_head);
        close_socket(client);
        return;
    }

    if (strcmp(request_path, "/health") == 0) {
        const char *health_body = "{\"status\":\"ok\"}";
        char cors_header[128] = "";
        if (cors_origin) {
            snprintf(cors_header, sizeof(cors_header),
                     "Access-Control-Allow-Origin: %s\r\n", cors_origin);
        }
        char health_header[2048];
        int hlen = snprintf(health_header, sizeof(health_header),
            "HTTP/1.1 200 OK\r\n"
            "Content-Type: application/json\r\n"
            "Content-Length: %zu\r\n"
            SECURITY_HEADERS
            "%s"
            "Vary: Origin\r\n"
            "Cache-Control: no-cache, must-revalidate\r\n"
            "Connection: close\r\n\r\n",
            strlen(health_body), cors_header);
        if (hlen < 0 || (size_t)hlen >= sizeof(health_header) || hlen < 4 ||
            memcmp(health_header + hlen - 4, "\r\n\r\n", 4) != 0) {
            fprintf(stderr, "Unable to format health response headers.\n");
        } else if (send_all(client, health_header, (size_t)hlen) != 0 ||
                   (!is_head &&
                    send_all(client, health_body, strlen(health_body)) != 0)) {
            fprintf(stderr, "Unable to send health response.\n");
        }
        close_socket(client);
        return;
    }

    if (is_head) {
        send_text_response_ex(client, "405 Method Not Allowed",
                              "Method Not Allowed\n", cors_origin, 0);
        close_socket(client);
        return;
    }

    const char *query = query_start ? query_start : "";
    if (strcmp(request_path, "/sequence") == 0) {
        (void)handle_sequence_request(client, query, response, RESPONSE_BUFFER_SIZE,
                                      cors_origin);
        if (acquired_api) rate_limit_release_api(client_ip);
        close_socket(client);
        return;
    }

    if (strcmp(request_path, "/plot") != 0) {
        send_text_response_ex(client, "404 Not Found", "Not Found\n",
                              cors_origin, 0);
        close_socket(client);
        return;
    }

    char expr[MAX_EXPRESSION_LENGTH + 1], xmin_s[32], xmax_s[32], xval_s[32], value_only_s[8];
    char int_min_s[32], int_max_s[32], a_s[32], b_s[32], angle_s[8];
    double xmin, xmax, xval, int_min, int_max, parameter_a, parameter_b;
    if (get_param(query, "expr", expr, sizeof(expr)) < 0 ||
        get_param(query, "xmin", xmin_s, sizeof(xmin_s)) < 0 ||
        get_param(query, "xmax", xmax_s, sizeof(xmax_s)) < 0 ||
        get_param(query, "xval", xval_s, sizeof(xval_s)) < 0 ||
        get_param(query, "valueOnly", value_only_s, sizeof(value_only_s)) < 0 ||
        get_param(query, "intMin", int_min_s, sizeof(int_min_s)) < 0 ||
        get_param(query, "intMax", int_max_s, sizeof(int_max_s)) < 0 ||
        get_param(query, "a", a_s, sizeof(a_s)) < 0 ||
        get_param(query, "b", b_s, sizeof(b_s)) < 0 ||
        get_param(query, "angle", angle_s, sizeof(angle_s)) < 0 ||
        !expr[0] ||
        parse_finite_number(xmin_s, -10.0, &xmin) != 0 ||
        parse_finite_number(xmax_s, 10.0, &xmax) != 0 ||
        parse_finite_number(xval_s, 0.0, &xval) != 0 ||
        parse_finite_number(int_min_s, xmin, &int_min) != 0 ||
        parse_finite_number(int_max_s, xmax, &int_max) != 0 ||
        parse_finite_number(a_s, 1.0, &parameter_a) != 0 ||
        parse_finite_number(b_s, 1.0, &parameter_b) != 0 ||
        (angle_s[0] != '\0' && strcmp(angle_s, "rad") != 0 &&
         strcmp(angle_s, "deg") != 0) ||
        xmin >= xmax || !isfinite(xmax - xmin)) {
        send_text_response_ex(client, "400 Bad Request",
                              "Invalid numeric parameters\n", cors_origin, 0);
        if (acquired_api) rate_limit_release_api(client_ip);
        close_socket(client);
        return;
    }

    size_t response_length;
    if (build_plot_response(response, RESPONSE_BUFFER_SIZE, &response_length,
            expr, xmin, xmax, xval, int_min, int_max, parameter_a, parameter_b,
            strcmp(angle_s, "deg") == 0, strcmp(value_only_s, "1") == 0,
            cors_origin) != 0) {
        send_text_response_ex(client, "500 Internal Server Error",
                              "Response too large\n", cors_origin, 0);
    } else {
        (void)send_all(client, response, response_length);
    }
    if (acquired_api) rate_limit_release_api(client_ip);
    close_socket(client);
}

int main(void) {
    int port;
    if (get_server_port(&port) != 0) return 1;

#if !defined(_WIN32) && defined(SIGPIPE)
    /* A client disconnecting mid-response must not kill the server on
       platforms without MSG_NOSIGNAL (e.g. macOS). */
    signal(SIGPIPE, SIG_IGN);
#endif

#ifdef _WIN32
    WSADATA wsa;
    if (WSAStartup(MAKEWORD(2, 2), &wsa) != 0) {
        fprintf(stderr, "Winsock initialization failed.\n");
        return 1;
    }
#endif

    socket_t server_fd = socket(AF_INET, SOCK_STREAM, 0);
    if (server_fd == INVALID_SOCKET) {
        fprintf(stderr, "Unable to create server socket.\n");
#ifdef _WIN32
        WSACleanup();
#endif
        return 1;
    }

    int reuse_address = 1;
#ifdef _WIN32
    int reuse_result = setsockopt(server_fd, SOL_SOCKET, SO_REUSEADDR,
        (const char *)&reuse_address, sizeof(reuse_address));
#else
    int reuse_result = setsockopt(server_fd, SOL_SOCKET, SO_REUSEADDR,
        &reuse_address, sizeof(reuse_address));
#endif
    if (reuse_result == SOCKET_ERROR) {
        fprintf(stderr, "Unable to enable SO_REUSEADDR.\n");
        close_socket(server_fd);
#ifdef _WIN32
        WSACleanup();
#endif
        return 1;
    }

    struct sockaddr_in addr;
    memset(&addr, 0, sizeof(addr));
    addr.sin_family = AF_INET;
    addr.sin_addr.s_addr = htonl(INADDR_ANY);
    addr.sin_port = htons((unsigned short)port);

#ifdef _WIN32
    int bind_result = bind(server_fd, (struct sockaddr *)&addr, sizeof(addr));
#else
    int bind_result = bind(server_fd, (struct sockaddr *)&addr, (socklen_t)sizeof(addr));
#endif
    if (bind_result == SOCKET_ERROR) {
        fprintf(stderr, "Unable to bind to port %d.\n", port);
        close_socket(server_fd);
#ifdef _WIN32
        WSACleanup();
#endif
        return 1;
    }
    if (listen(server_fd, 128) == SOCKET_ERROR) {
        fprintf(stderr, "Unable to listen on port %d.\n", port);
        close_socket(server_fd);
#ifdef _WIN32
        WSACleanup();
#endif
        return 1;
    }

    printf("C-Math Plotter listening on http://0.0.0.0:%d\n", port);
    fflush(stdout);
    int workers = start_worker_threads();
    if (workers == 0) {
        fprintf(stderr, "Unable to start worker threads.\n");
        close_socket(server_fd);
#ifdef _WIN32
        WSACleanup();
#endif
        return 1;
    }
    printf("%d worker threads, queue capacity %d\n",
           workers, CONNECTION_QUEUE_CAPACITY);
    fflush(stdout);

    while (1) {
        struct sockaddr_in client_addr;
#ifdef _WIN32
        int client_addr_length = (int)sizeof(client_addr);
#else
        socklen_t client_addr_length = (socklen_t)sizeof(client_addr);
#endif
        socket_t client = accept(server_fd,
                                 (struct sockaddr *)&client_addr,
                                 &client_addr_length);
        if (client == INVALID_SOCKET) {
#ifdef _WIN32
            int accept_error = WSAGetLastError();
            if (accept_error == WSAEINTR || accept_error == WSAECONNRESET ||
                accept_error == WSAECONNABORTED) continue;
            if (accept_error == WSAEMFILE || accept_error == WSAENOBUFS) {
                /* Transient resource exhaustion must not kill the
                   server; back off briefly and keep accepting. */
                Sleep(100);
                continue;
            }
#else
            if (errno == EINTR || errno == ECONNABORTED) continue;
            if (errno == EMFILE || errno == ENFILE ||
                errno == ENOBUFS || errno == ENOMEM) {
                struct timespec backoff = { 0, 100000000 };
                nanosleep(&backoff, NULL);
                continue;
            }
#endif
            fprintf(stderr, "Unable to accept client connection.\n");
            break;
        }

        char peer_ip[46] = "unknown";
#ifdef _WIN32
        InetNtopA(AF_INET, &client_addr.sin_addr, peer_ip, sizeof(peer_ip));
#else
        inet_ntop(AF_INET, &client_addr.sin_addr, peer_ip, sizeof(peer_ip));
#endif
        if (queue_try_push(client, peer_ip) != 0) {
            reject_connection(client);
        }
    }

    close_socket(server_fd);
#ifdef _WIN32
    WSACleanup();
#endif
    return 0;
}
#endif