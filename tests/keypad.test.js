// Unit tests for math-keypad insert plans in script.js.
// Run: node --test tests/keypad.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
// Editor section first (mathEditorExponentAt / mathEditorNextCaret),
// then the keypad plans, then the normalizer for evaluation checks.
const editor = source.slice(
    source.indexOf("// MATH TYPESET START"),
    source.indexOf("// MATH EDITOR END"));
const keypad = source.slice(
    source.indexOf("// KEYPAD START"),
    source.indexOf("// KEYPAD END"));
const normalize = source.slice(
    source.indexOf("function convertNestedNotation"),
    source.indexOf("// MATH TYPESET START"));
assert.ok(editor.length > 1000 && keypad.length > 100 && normalize.length > 100, "extraction markers missing in script.js");
const sandbox = { console };
vm.createContext(sandbox);
vm.runInContext(editor, sandbox);
vm.runInContext(keypad, sandbox);
vm.runInContext(normalize, sandbox);
const {
    keypadFractionPlan, keypadPowerPlan,
    keypadBackspacePlan, mathEditorNextCaret, normalizeMathExpression
} = sandbox;
// const declarations don't attach to the vm sandbox global
const KEYPAD_TEMPLATES = vm.runInContext("KEYPAD_TEMPLATES", sandbox);

// Apply a plan the way insertAtExpressionSelection does.
const apply = (value, plan) => ({
    value: value.slice(0, plan.replaceStart) + plan.text +
        value.slice(plan.replaceEnd),
    caret: plan.replaceStart + plan.caretOffset
});
const evaluate = (expression, x) => {
    const normalized = normalizeMathExpression(expression)
        .replace(/\^/g, "**");
    const fn = new Function("x", "sin", "cos", "tan", "asin", "acos",
        "atan", "sqrt", "abs", "exp", "ln", "log", "pi", "e",
        `return (${normalized});`);
    return fn(x, Math.sin, Math.cos, Math.tan, Math.asin, Math.acos,
        Math.atan, Math.sqrt, Math.abs, Math.exp, Math.log,
        Math.log10, Math.PI, Math.E);
};

test("fraction key wraps the term before the caret as numerator", () => {
    // Only the current term becomes the numerator (standard
    // precedence, Desmos behavior); select-all + ÷ wraps everything.
    let plan = keypadFractionPlan("x+1", 3, 3);
    let result = apply("x+1", plan);
    assert.equal(result.value, "x+(1)/()");
    assert.equal(result.caret, 7); // inside denominator
    const completed = result.value.slice(0, result.caret) + "x-1" +
        result.value.slice(result.caret);
    assert.equal(completed, "x+(1)/(x-1)");
    assert.equal(evaluate(completed, 2), 3);
    // Parenthesized numerator wraps whole: (x+1)/(x-1) at x=2 is 3
    result = apply("(x+1)", keypadFractionPlan("(x+1)", 5, 5));
    assert.equal(result.value, "((x+1))/()");
    const completed2 = result.value.slice(0, result.caret) + "x-1" +
        result.value.slice(result.caret);
    assert.equal(evaluate(completed2, 2), 3);

    plan = keypadFractionPlan("sin(x)", 6, 6);
    assert.equal(apply("sin(x)", plan).value, "(sin(x))/()");
    plan = keypadFractionPlan("2x", 2, 2);
    assert.equal(apply("2x", plan).value, "(2x)/()");
    // Only the current term wraps, not the whole sum before it
    plan = keypadFractionPlan("x^2+3", 5, 5);
    assert.equal(apply("x^2+3", plan).value, "x^2+(3)/()");
});

test("fraction key: empty field, selection, exponent", () => {
    let result = apply("", keypadFractionPlan("", 0, 0));
    assert.equal(result.value, "()/()");
    assert.equal(result.caret, 1); // numerator first
    // ArrowRight jumps numerator -> denominator in one press
    const typed = "(x+1)/()";
    assert.equal(mathEditorNextCaret(typed, 4, 1), 7);
    assert.equal(mathEditorNextCaret(typed, 7, -1), 4);

    result = apply("x+1", keypadFractionPlan("x+1", 0, 3));
    assert.equal(result.value, "(x+1)/()");
    assert.equal(result.caret, 7);

    // Inside a bare exponent the fraction stays in the exponent
    result = apply("x^2", keypadFractionPlan("x^2", 3, 3));
    assert.equal(result.value, "x^((2)/())");
    const completed = result.value.slice(0, result.caret) + "3" +
        result.value.slice(result.caret);
    assert.ok(Math.abs(evaluate(completed, 8) - 4) < 1e-9);
});

test("power keys: x² and x^y templates", () => {
    let result = apply("", keypadPowerPlan("", 0, 0, "square"));
    assert.equal(result.value, "x^2");
    assert.equal(evaluate(result.value, 3), 9);
    result = apply("x+1", keypadPowerPlan("x+1", 3, 3, "square"));
    assert.equal(result.value, "x+1^2"); // applies to operand before caret
    result = apply("(x+1)", keypadPowerPlan("(x+1)", 5, 5, "square"));
    assert.equal(result.value, "(x+1)^2");
    result = apply("", keypadPowerPlan("", 0, 0, "power"));
    assert.equal(result.value, "x^()");
    assert.equal(result.caret, 3); // inside exponent box
    result = apply("x+1", keypadPowerPlan("x+1", 0, 3, "power"));
    assert.equal(result.value, "(x+1)^()");
    assert.equal(result.caret, 7);
    // Sequence variable
    result = apply("", keypadPowerPlan("", 0, 0, "square", "n"));
    assert.equal(result.value, "n^2");
});

test("function templates insert plain syntax, caret inside", () => {
    for (const [name, template] of Object.entries(KEYPAD_TEMPLATES)) {
        assert.equal(template.text[template.caret], ")",
            `${name} caret not inside parens`);
        // The HTML key must insert exactly this template
        assert.ok(html.includes(
            `data-insert="${template.text}" data-caret="${template.caret}"`),
            `${name} key missing/mismatched in index.html`);
    }
    assert.equal(evaluate("sin(x)", Math.PI / 2), 1);
    assert.ok(Math.abs(evaluate("sqrt(x+1)", 3) - 2) < 1e-12);
    assert.equal(evaluate("abs(x)", -3), 3);
    assert.ok(Math.abs(evaluate("asin(x)", 1) - Math.PI / 2) < 1e-12);
    assert.ok(Math.abs(evaluate("atan(x)", 1) - Math.PI / 4) < 1e-12);
    assert.ok(Math.abs(evaluate("e^(x)", 1) - Math.E) < 1e-12);
    // Inverse trig normalizes as a function, not a*sin(x)
    assert.equal(normalizeMathExpression("asin(x)"), "asin(x)");
    assert.equal(normalizeMathExpression("2asin(x)"), "2*asin(x)");
});

test("backspace removes whole empty templates, else one char", () => {
    // vm-realm objects: compare fields, not prototypes
    const planEq = (plan, value, caret) => {
        assert.equal(plan.value, value);
        assert.equal(plan.caret, caret);
    };
    planEq(keypadBackspacePlan("sin()", 4, 4), "", 0);
    planEq(keypadBackspacePlan("x+sqrt()", 7, 7), "x+", 2);
    planEq(keypadBackspacePlan("x^()", 3, 3), "x", 1);
    planEq(keypadBackspacePlan("()/()", 1, 1), "", 0); // empty numerator: whole template
    planEq(keypadBackspacePlan("()/()", 4, 4), "", 0);
    planEq(keypadBackspacePlan("(x+1)", 1, 1), "x+1", 0); // pair-delete
    planEq(keypadBackspacePlan("sin(x)", 6, 6), "sin(x", 5);
    assert.equal(keypadBackspacePlan("", 0, 0), null);
    planEq(keypadBackspacePlan("x+1", 0, 3), "", 0);
});

test("arrow keys exit exponents and step normally", () => {
    assert.equal(mathEditorNextCaret("x^2", 2, 1), 3); // exit exponent
    assert.equal(mathEditorNextCaret("e^(x^2)", 5, 1), 7); // outer exit
    assert.equal(mathEditorNextCaret("sin(x)", 4, 1), 5);
    assert.equal(mathEditorNextCaret("sin(x)", 4, -1), 3);
    assert.equal(mathEditorNextCaret("x", 1, 1), 1);
    assert.equal(mathEditorNextCaret("x", 0, -1), 0);
});

test("keypad HTML has every required key, grouped", () => {
    for (const marker of [
        'data-insert="+"', 'data-insert="-"', 'data-insert="×"',
        'data-key-action="fraction"', 'data-insert="("',
        'data-insert=")"', 'data-key-action="square"',
        'data-key-action="power"', 'data-insert="sqrt()"',
        'data-insert="abs()"', 'data-insert-variable',
        'data-insert="π"', 'data-insert="e"',
        'data-insert="sin()"', 'data-insert="cos()"',
        'data-insert="tan()"', 'data-insert="ln()"',
        'data-insert="log()"', 'data-insert="exp()"',
        'data-insert="asin()"', 'data-insert="acos()"',
        'data-insert="atan()"', 'data-key-action="left"',
        'data-key-action="right"', 'data-key-action="backspace"',
        'data-key-action="clear"', 'data-key-action="plot"'
    ]) {
        assert.ok(html.includes(marker), `missing key ${marker}`);
    }
});

test("normalizer: bare function arguments, decimal comma, log2", () => {
    // sin x must not become sin*x (which the C parser reads as NaN).
    assert.equal(normalizeMathExpression("sin x"), "sin x");
    assert.equal(normalizeMathExpression("sqrt 2"), "sqrt 2");
    assert.equal(normalizeMathExpression("ln x"), "ln x");
    assert.equal(normalizeMathExpression("2 sin x").replace(/\s+/g, ""), "2*sinx");
    // pi is a constant: implicit multiplication stays.
    assert.equal(normalizeMathExpression("pi x").replace(/\s+/g, ""), "pi*x");
    // French decimal comma.
    assert.equal(normalizeMathExpression("1,5x"), "1.5*x");
    assert.equal(normalizeMathExpression("0,25*x"), "0.25*x");
    // log base 2 spellings.
    assert.equal(normalizeMathExpression("log2(x)"), "log2(x)");
    assert.equal(normalizeMathExpression("log_2(x)"), "log2(x)");
    assert.equal(normalizeMathExpression("2log2(x)"), "2*log2(x)");
    // Typed without space/parentheses.
    assert.equal(normalizeMathExpression("sinx"), "sin(x)");
    assert.equal(normalizeMathExpression("lnx"), "ln(x)");
    // Sequence notation u_n is the term variable.
    assert.equal(normalizeMathExpression("u_n+1"), "u+1");
});
