// Unit tests for bac/fac tools helpers (complexes, probabilités,
// suites analysis, étude complète helpers) in script.js.
// Run: node --test tests/tools.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(source.indexOf("// TOOLS START"),
    source.indexOf("// TOOLS END"));
assert.ok(section.length > 1000, "extraction markers missing in script.js");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(section, sandbox);
const { parseComplex, complexOps, complexInfo, binomialPmf, binomialCdf,
    poissonPmf, normalCdf, analyzeSequenceTerms, studyParity,
    studyObliqueAsymptote, studyRoots, studyInflections } = sandbox;
const near = (a, b, eps = 1e-9) =>
    assert.ok(Math.abs(a - b) < eps, `${a} !~= ${b}`);

test("parseComplex: 3+4i, -2i, 5, i, 2-3i, garbage", () => {
    assert.deepEqual({ ...parseComplex("3+4i") }, { re: 3, im: 4 });
    assert.deepEqual({ ...parseComplex("-2i") }, { re: 0, im: -2 });
    assert.deepEqual({ ...parseComplex("5") }, { re: 5, im: 0 });
    assert.deepEqual({ ...parseComplex("i") }, { re: 0, im: 1 });
    assert.deepEqual({ ...parseComplex("2 - 3i") }, { re: 2, im: -3 });
    assert.equal(parseComplex("abc"), null);
    assert.equal(parseComplex(""), null);
});

test("complexInfo: |3+4i|=5, arg~0.927, inverse, conjugate", () => {
    const info = complexInfo({ re: 3, im: 4 });
    near(info.modulus, 5);
    near(info.argument, 0.9272952180016122, 1e-12);
    near(info.inverse.re, 3 / 25);
    near(info.inverse.im, -4 / 25);
    assert.deepEqual({ ...info.conjugate }, { re: 3, im: -4 });
    near(complexInfo({ re: 1, im: 1 }).argument, Math.PI / 4, 1e-12);
    near(complexInfo({ re: 0, im: -2 }).argument, -Math.PI / 2, 1e-12);
});

test("complexOps: (3+4i)/(1+i) and product", () => {
    const ops = complexOps({ re: 3, im: 4 }, { re: 1, im: 1 });
    near(ops.div.re, 3.5);
    near(ops.div.im, 0.5);
    near(ops.mul.re, -1);
    near(ops.mul.im, 7);
    assert.equal(complexOps({ re: 1, im: 0 }, { re: 0, im: 0 }).div, null);
});

test("binomial B(10,0.5): P(X=5)=0.24609375, CDF sums to 1", () => {
    near(binomialPmf(10, 0.5, 5), 0.24609375, 1e-12);
    near(binomialCdf(10, 0.5, 10), 1, 1e-12);
    near(binomialCdf(10, 0.5, 4) + binomialPmf(10, 0.5, 5) +
        (1 - binomialCdf(10, 0.5, 5)), 1, 1e-12);
});

test("poisson P(3): P(X=2) and normal N(0,1) P(-1<X<1)~0.683", () => {
    near(poissonPmf(3, 2), Math.exp(-3) * 9 / 2, 1e-12);
    near(normalCdf(0, 1, 1) - normalCdf(0, 1, -1), 0.6826894921370859, 1e-6);
    near(normalCdf(0, 1, 0), 0.5, 1e-9);
});

test("analyzeSequenceTerms: 1/n decreasing limit 0, n^2 diverges", () => {
    const inv = analyzeSequenceTerms(
        Array.from({ length: 51 }, (_, n) => ({ n, u: 1 / (n + 1) })));
    assert.equal(inv.monotonicity, "decreasing");
    near(inv.limit, 1 / 51, 1e-9);
    const sq = analyzeSequenceTerms(
        Array.from({ length: 21 }, (_, n) => ({ n, u: n * n })));
    assert.equal(sq.monotonicity, "increasing");
    assert.equal(sq.diverges, true);
    const alt = analyzeSequenceTerms(
        Array.from({ length: 21 }, (_, n) =>
            ({ n, u: ((-1) ** n) / (n + 1) })));
    assert.equal(alt.monotonicity, "none");
    near(alt.sum, Array.from({ length: 21 }, (_, n) =>
        ((-1) ** n) / (n + 1)).reduce((a, b) => a + b, 0), 1e-12);
});

test("studyParity: x^2 even, x^3 odd, exp neither", () => {
    assert.equal(studyParity(x => x * x), "even");
    assert.equal(studyParity(x => x ** 3), "odd");
    assert.equal(studyParity(x => Math.exp(x)), "neither");
});

test("studyObliqueAsymptote: (x^2+1)/(x-1) -> y=x+1 both sides", () => {
    const f = x => (x * x + 1) / (x - 1);
    for (const side of [1, -1]) {
        const oblique = studyObliqueAsymptote(f, side);
        assert.ok(oblique, `side ${side}`);
        near(oblique.a, 1, 1e-3);
        near(oblique.b, 1, 1e-2);
    }
    assert.equal(studyObliqueAsymptote(x => x * x, 1), null);
    assert.equal(studyObliqueAsymptote(x => 1 / x, 1), null);
});

test("studyRoots: x^2-4 -> -2, 2 ; ln(x) -> 1", () => {
    const roots = studyRoots(x => x * x - 4);
    assert.equal(roots.length, 2);
    near(roots[0], -2, 1e-6);
    near(roots[1], 2, 1e-6);
    const lnRoots = studyRoots(x => Math.log(x));
    assert.equal(lnRoots.length, 1);
    near(lnRoots[0], 1, 1e-6);
});

test("studyInflections: x^3 -> 0, x^2 -> none", () => {
    const points = studyInflections(x => x ** 3);
    assert.ok(points.some(p => Math.abs(p.x) < 0.05));
    assert.equal(studyInflections(x => x * x).length, 0);
});

test("audit 2026-12-18: roots of f=0 are an interval, tan roots near 0", () => {
    assert.equal(studyRoots(() => 0), null);
    assert.equal(studyRoots(() => 5).length, 0);
    const tanRoots = studyRoots(x => Math.tan(x));
    assert.ok(tanRoots.some(r => Math.abs(r) < 1e-6));
    assert.ok(Math.max(...tanRoots.map(Math.abs)) < 20);
});

test("audit: tan inflections at k*pi, none at poles; abs none", () => {
    const points = studyInflections(x => Math.tan(x));
    assert.ok(points.length >= 3);
    for (const p of points) {
        assert.ok(Math.abs(p.y) < 1e-6, `pole inflection ${p.x},${p.y}`);
    }
    assert.equal(studyInflections(x => Math.abs(x)).length, 0);
    assert.equal(studyInflections(x => 1 / x).length, 0);
});

test("audit: parseComplex rejects Infinity/huge/garbage inputs", () => {
    assert.equal(parseComplex("9".repeat(400)), null);
    assert.equal(parseComplex("3+" + "9".repeat(400) + "i"), null);
    assert.equal(parseComplex("1" + "0".repeat(200)), null);
    assert.equal(parseComplex("__proto__"), null);
    assert.equal(parseComplex("constructor"), null);
    assert.deepEqual({ ...parseComplex("-i") }, { re: 0, im: -1 });
});

test("audit: poissonCdf huge k returns fast, binomial edges", () => {
    const { poissonCdf } = sandbox;
    const start = Date.now();
    near(poissonCdf(3, 1000000), 1, 1e-12);
    assert.ok(Date.now() - start < 1000, "poissonCdf too slow");
    near(binomialPmf(10, 0.5, 11), 0);
    near(binomialCdf(500, 0.5, 500), 1, 1e-9);
});

test("audit: animation cancel redraws, share params capped", () => {
    assert.match(source, /function cancelCurveReveal\(redraw = true\)/);
    assert.match(source, /cancelCurveReveal\(false\)/);
    assert.match(source, /sharedParameterCount > 20/);
    assert.match(source, /gridStep/);
    assert.match(source, /k > 1000/);
});
