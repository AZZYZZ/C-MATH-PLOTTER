// Unit tests for the sample-based analysis section of script.js.
// Run: node --test tests/analysis.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(
    source.indexOf("// ANALYSIS START"),
    source.indexOf("// ANALYSIS END"));
const formatSection = source.slice(
    source.indexOf("function formatNumber"),
    source.indexOf("function formatXValue"));
assert.ok(section.length > 1000 && formatSection.length > 100, "extraction markers missing in script.js");
const sandbox = { t: () => "undefined" };
vm.createContext(sandbox);
vm.runInContext(formatSection, sandbox);
vm.runInContext(section, sandbox);
const {
    findRootsFromSamples,
    findExtremaFromSamples,
    findIntersectionsFromSamples,
    areaBetweenFromSamples,
    tangentEquationPlain,
    formatNumber
} = sandbox;

const sample = (fn, xmin = -10, xmax = 10, n = 501) =>
    Array.from({ length: n }, (_, i) => {
        const x = xmin + (xmax - xmin) * i / (n - 1);
        const y = fn(x);
        return { x, y: Number.isFinite(y) ? y : null };
    });

test("roots of x^2-4 are -2 and 2", () => {
    const roots = findRootsFromSamples(sample(x => x * x - 4));
    assert.equal(roots.length, 2);
    assert.ok(Math.abs(roots[0].x + 2) < 1e-3, roots[0].x);
    assert.ok(Math.abs(roots[1].x - 2) < 1e-3, roots[1].x);
});

test("1/x has no false root across the asymptote", () => {
    const roots = findRootsFromSamples(sample(x => 1 / x));
    assert.equal(roots.length, 0);
});

test("sin(x) extrema near pi/2 + k*pi with alternating kinds", () => {
    const extrema = findExtremaFromSamples(sample(Math.sin, -10, 10));
    assert.equal(extrema.length, 6);
    for (const e of extrema) {
        assert.ok(Math.abs(Math.abs(e.y) - 1) < 0.01, e);
        assert.equal(e.kind, e.y > 0 ? "max" : "min");
    }
    const near = extrema.find(e => Math.abs(e.x - Math.PI / 2) < 0.05);
    assert.ok(near && near.kind === "max");
});

test("x^2-4 minimum at (0,-4)", () => {
    const extrema = findExtremaFromSamples(sample(x => x * x - 4));
    assert.equal(extrema.length, 1);
    assert.equal(extrema[0].kind, "min");
    assert.ok(Math.abs(extrema[0].x) < 0.05);
    assert.ok(Math.abs(extrema[0].y + 4) < 0.01);
});

test("intersections of x^2 and x are 0 and 1", () => {
    const points = findIntersectionsFromSamples(
        sample(x => x * x, -2, 2), sample(x => x, -2, 2));
    assert.equal(points.length, 2);
    assert.ok(Math.abs(points[0].x) < 1e-3, points[0].x);
    assert.ok(Math.abs(points[1].x - 1) < 1e-3, points[1].x);
    assert.ok(Math.abs(points[1].y - 1) < 1e-3);
});

test("area between x^2 and x on [0,1] is 1/6", () => {
    const area = areaBetweenFromSamples(
        sample(x => x * x, -2, 2), sample(x => x, -2, 2), 0, 1);
    assert.ok(Math.abs(area - 1 / 6) < 1e-3, area);
});

test("area between sin and cos on [0, 2pi] approx 4*sqrt(2)", () => {
    const area = areaBetweenFromSamples(
        sample(Math.sin, 0, 2 * Math.PI, 2001),
        sample(Math.cos, 0, 2 * Math.PI, 2001),
        0, 2 * Math.PI);
    assert.ok(Math.abs(area - 4 * Math.SQRT2) < 0.01, area);
});

test("tangent to x^2 at x=2 is y=4x-4", () => {
    assert.equal(tangentEquationPlain(2, 4, 4), "y=4*x-4");
    assert.equal(tangentEquationPlain(0, 1, 0), "y=1");
    assert.equal(tangentEquationPlain(1, 2, 1), "y=x+1");
    assert.equal(tangentEquationPlain(0, 0, -1), "y=-x");
    assert.equal(tangentEquationPlain(3, 9, 6), "y=6*x-9");
    // Exploding slope/intercept near a singularity: no equation.
    assert.equal(tangentEquationPlain(0, 1, 3.45e308), "");
    assert.equal(tangentEquationPlain(1, 1e16, 2), "");
});

test("negative zero is normalized in formatted coordinates", () => {
    assert.equal(formatNumber(-0, 2), "0.00");
    assert.equal(formatNumber(-0.0001, 3), "0.000");
    assert.equal(formatNumber(-0.004, 2), "0.00");
    assert.equal(formatNumber(0, 3), "0.000");
    // Genuine negatives keep their sign.
    assert.equal(formatNumber(-0.001, 3), "-0.001");
    assert.equal(formatNumber(-4, 3), "-4.000");
    // Astronomical magnitudes read as infinity, not e+42 noise.
    assert.equal(formatNumber(-2.702145090225613e42, 3), "−∞");
    assert.equal(formatNumber(3.45e308, 3), "+∞");
    assert.equal(formatNumber(1e15, 3), "+∞");
    assert.equal(formatNumber(-1e15, 3), "−∞");
    assert.equal(formatNumber(Infinity, 3), "+∞");
    assert.equal(formatNumber(-Infinity, 3), "−∞");
    assert.equal(formatNumber(NaN, 3), "undefined");
    assert.equal(formatNumber(null, 3), "undefined");
    // Legitimately large values below the cap keep scientific form.
    assert.equal(formatNumber(9.999e14, 3), "9.999e+14");
    assert.equal(formatNumber(-1.5e12, 3), "-1.5e+12");
    assert.equal(formatNumber(12345678, 3), "1.235e+7");
    assert.equal(formatNumber(9999999, 3), "9999999.000");
    assert.equal(formatNumber(1e7, 3), "1e+7");
    assert.equal(formatNumber(0.00001, 3), "1e-5");
    // Floating-point dust snaps to 0 (extremum x of x^2-4).
    assert.equal(formatNumber(-2.776e-15, 3), "0.000");
    assert.equal(formatNumber(5e-13, 3), "0.000");
    assert.equal(formatNumber(2e-9, 3), "2e-9");
    assert.equal(formatNumber(-0.00001, 3), "-1e-5");
    // Tangent equation with -0 slope/intercept shows no -0 either.
    assert.equal(tangentEquationPlain(0, -0, -0), "y=0");
    assert.equal(tangentEquationPlain(-0, 1, -0.0001), "y=1");
});

const syntaxSection = source.slice(
    source.indexOf("function hasPlausibleSyntax"),
    source.indexOf("function setLoading"));
vm.runInContext(syntaxSection, sandbox);
test("hasPlausibleSyntax catches typos, keeps valid syntax", () => {
    const f = sandbox.hasPlausibleSyntax;
    assert.equal(f("sin("), false);
    assert.equal(f("abc^^"), false);
    assert.equal(f("x+"), false);
    assert.equal(f("sin()"), false);
    assert.equal(f("x)"), false);
    assert.equal(f(""), false);
    assert.equal(f("sin^2(x)"), true);
    assert.equal(f("x-e^(x^2)"), true);
    assert.equal(f("1/x"), true);
    assert.equal(f("-x+2"), true);
    assert.equal(f("sin(x)*x"), true);
});

test("analysisLabelCap declutters dense callouts", () => {
    const cap = sandbox.analysisLabelCap;
    assert.equal(cap(13, 900), 8);   // sin(x) on [-10,10] desktop
    assert.equal(cap(13, 390), 6);   // mobile
    assert.equal(cap(3, 900), 3);    // x^2-4 unchanged
    assert.equal(cap(0, 900), 0);
});

test("area between returns null across gaps, 0 on equal bounds", () => {
    // sqrt(x) undefined on [-1,0): partial area must not be reported.
    assert.equal(areaBetweenFromSamples(
        sample(x => Math.sqrt(x), -1, 1), sample(() => 0, -1, 1), -1, 1), null);
    // Pole inside the interval.
    assert.equal(areaBetweenFromSamples(
        sample(x => 1 / x, -1, 1), sample(() => 0, -1, 1), -1, 1), null);
    // Bounds beyond the sampled range.
    assert.equal(areaBetweenFromSamples(
        sample(x => x, -1, 1), sample(() => 0, -1, 1), -2, 1), null);
    assert.equal(areaBetweenFromSamples(
        sample(x => x, -1, 1), sample(() => 0, -1, 1), -1, 2), null);
    // Equal bounds: zero area, not null.
    assert.equal(areaBetweenFromSamples(
        sample(x => x, -1, 1), sample(() => 0, -1, 1), 0.5, 0.5), 0);
});

test("1/x asymptote rejection with samples straddling the pole", () => {
    // n=500: no sample lands exactly on x=0, so the sign flip across
    // the pole must be rejected by magnitude, not by a null sample.
    const roots = findRootsFromSamples(sample(x => 1 / x, -10, 10, 500));
    assert.equal(roots.length, 0);
});

test("no false inflection point across the 1/x asymptote", () => {
    const start = source.indexOf("function getMedianMagnitude");
    const end = source.indexOf("function getZeroCrossings");
    assert.ok(start >= 0 && end > start, "inflection extraction markers");
    const extra = {};
    vm.createContext(extra);
    vm.runInContext(source.slice(start, end), extra);
    const points = [];
    const second = [];
    for (let i = 0; i <= 500; i++) {
        const x = -10.03 + i * (20.02 / 500);
        points.push({ x, y: 1 / x });
        second.push({ x, y: 2 / (x * x * x) });
    }
    assert.equal(extra.getInflectionPoints(second, points).length, 0);
    // x^3 keeps its genuine inflection at 0.
    const cube = points.map(p => ({ x: p.x, y: p.x ** 3 }));
    const cubeSecond = points.map(p => ({ x: p.x, y: 6 * p.x }));
    assert.ok(extra.getInflectionPoints(cubeSecond, cube).length >= 1);
});
