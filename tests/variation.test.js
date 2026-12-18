// Unit tests for the variation-table model builder in script.js.
// Run: node --test tests/variation.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section =
    source.slice(source.indexOf("// ANALYSIS START"),
        source.indexOf("// ANALYSIS END")) +
    source.slice(source.indexOf("// VARIATION START"),
        source.indexOf("// VARIATION END"));
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(section, sandbox);
const { buildVariationModel, formatVariationNumber } = sandbox;
// Model arrays come from the vm realm; compare structurally via JSON.
const eq = (actual, expected) =>
    assert.equal(JSON.stringify(actual), JSON.stringify(expected));

const sample = (fn, xmin, xmax, n = 501) =>
    Array.from({ length: n }, (_, i) => {
        const x = xmin + (xmax - xmin) * i / (n - 1);
        const y = fn(x);
        return { x, y: Number.isFinite(y) ? y : null };
    });
const derivative = (fn, xmin, xmax) => sample(x => {
    const h = 1e-5 * Math.max(1, Math.abs(x));
    return Number.isFinite(fn(x)) ? (fn(x + h) - fn(x - h)) / (2 * h) : NaN;
}, xmin, xmax);
const model = (fn, xmin, xmax) => buildVariationModel(
    sample(fn, xmin, xmax), derivative(fn, xmin, xmax), xmin, xmax);

test("sin^2(x) on [0, pi]: min 0, max 1 at pi/2, signs + then -", () => {
    const m = model(x => Math.sin(x) ** 2, 0, Math.PI);
    eq(m.nodes.map(n => n.xLabel), ["0", "π/2", "π"]);
    eq(m.nodes.map(n => n.yLabel), ["0", "1", "0"]);
    eq(m.nodes.map(n => n.pos), ["bottom", "top", "bottom"]);
    assert.equal(m.nodes[1].kind, "max");
    eq(m.intervals.map(i => i.sign), [1, -1]);
    assert.equal(m.truncated, false);
});

test("x^2-4 on [-5,5]: endpoints 21, min -4 at 0, signs - then +", () => {
    const m = model(x => x * x - 4, -5, 5);
    eq(m.nodes.map(n => n.xLabel), ["−5", "0", "5"]);
    eq(m.nodes.map(n => n.yLabel), ["21", "−4", "21"]);
    eq(m.nodes.map(n => n.pos), ["top", "bottom", "top"]);
    assert.equal(m.nodes[1].kind, "min");
    eq(m.intervals.map(i => i.sign), [-1, 1]);
});

test("default interval [-10,10]: endpoints are domain min/max x", () => {
    const m = model(x => x * x, -10, 10);
    eq(m.nodes.map(n => n.xLabel), ["−10", "0", "10"]);
    eq(m.nodes.map(n => n.yLabel), ["100", "0", "100"]);
    eq(m.intervals.map(i => i.sign), [-1, 1]);
});

test("UI defaults: x=0, variation opens directly, no values tab", () => {
    const html = fs.readFileSync(
        path.join(__dirname, "..", "index.html"), "utf8");
    assert.match(html, /id="xval" value="0"/);
    assert.match(html, /id="xmin" value="-10"/);
    assert.match(html, /id="xmax" value="10"/);
    assert.ok(!html.includes("valuesTabButton"));
    assert.ok(!html.includes("variationTabButton"));
    assert.match(html, /id="valuesPanel" hidden/);
    assert.ok(!/id="variationPanel"[^>]*hidden/.test(html));
    assert.match(html,
        /id="valuesTableBtn"[^>]*>[\s\S]*?data-i18n="variationTitle"/);
    assert.ok(!source.includes("setTableTab"));
    assert.ok(!source.includes("activeTableTab"));
});

test("1/x on [-5,5]: double bar at 0 with -inf/+inf limits", () => {
    const m = model(x => 1 / x, -5, 5);
    assert.equal(m.nodes.length, 3);
    const pole = m.nodes[1];
    assert.equal(pole.kind, "discontinuity");
    assert.equal(pole.xLabel, "0");
    assert.equal(pole.undefined, true);
    assert.equal(pole.leftLabel, "−∞");
    assert.equal(pole.rightLabel, "+∞");
    assert.equal(pole.leftPos, "bottom");
    assert.equal(pole.rightPos, "top");
    eq(m.intervals.map(i => i.sign), [-1, -1]);
});

test("tan(x) on [-2,2]: asymptotes at -pi/2 and pi/2", () => {
    const m = model(Math.tan, -2, 2);
    const poles = m.nodes.filter(n => n.kind === "discontinuity");
    eq(poles.map(n => n.xLabel), ["−π/2", "π/2"]);
    eq(poles.map(n => [n.leftLabel, n.rightLabel]),
        [["+∞", "−∞"], ["+∞", "−∞"]]);
    eq(m.intervals.map(i => i.sign), [1, 1, 1]);
});

test("ln(x) on [-5,5]: undefined region then domain boundary at 0", () => {
    const m = model(Math.log, -5, 5);
    assert.equal(m.nodes[0].undefined, true);
    assert.equal(m.nodes[0].yLabel, null);
    assert.equal(m.intervals[0].sign, null);
    const boundary = m.nodes[1];
    assert.equal(boundary.kind, "domain");
    assert.equal(boundary.xLabel, "0");
    assert.equal(boundary.rightLabel, "−∞");
    assert.equal(m.intervals[1].sign, 1);
});

test("constant function: flat sign 0", () => {
    const m = model(() => 3, -5, 5);
    assert.equal(m.nodes.length, 2);
    eq(m.intervals.map(i => i.sign), [0]);
    eq(m.nodes.map(n => n.yLabel), ["3", "3"]);
});

test("dense extrema are capped at 15 interior points", () => {
    const m = model(x => Math.sin(10 * x), -10, 10);
    assert.equal(m.truncated, true);
    assert.equal(m.nodes.length, 17);
});

test("formatVariationNumber: pi fractions, rationals, noise snapping", () => {
    assert.equal(formatVariationNumber(Math.PI / 6), "π/6");
    assert.equal(formatVariationNumber(Math.PI / 2), "π/2");
    assert.equal(formatVariationNumber(5 * Math.PI / 6), "5π/6");
    assert.equal(formatVariationNumber(Math.PI), "π");
    assert.equal(formatVariationNumber(2 * Math.PI), "2π");
    assert.equal(formatVariationNumber(-Math.PI / 3), "−π/3");
    assert.equal(formatVariationNumber(0.5), "1/2");
    assert.equal(formatVariationNumber(2.5), "5/2");
    assert.equal(formatVariationNumber(-2.77e-15), "0");
    assert.equal(formatVariationNumber(-4), "−4");
    assert.equal(formatVariationNumber(21), "21");
    assert.equal(formatVariationNumber(0.827), "0.827");
    assert.equal(formatVariationNumber(null), "‖");
});

test("huge variation values read as infinity, not e+308", () => {
    assert.equal(formatVariationNumber(3.45e308), "+∞");
    assert.equal(formatVariationNumber(-1e15), "−∞");
    assert.equal(formatVariationNumber(Infinity), "+∞");
    assert.equal(formatVariationNumber(-Infinity), "−∞");
    assert.equal(formatVariationNumber(null), "‖");
    assert.equal(formatVariationNumber(NaN), "‖");
    // Below the cap, large values still format numerically.
    assert.ok(!formatVariationNumber(12345).includes("∞"));
});
