// Unit tests for the real-domain variation-table model builder
// in script.js. Run: node --test tests/variation.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(source.indexOf("// VARIATION START"),
    source.indexOf("// VARIATION END"));
assert.ok(section.length > 1000, "extraction markers missing in script.js");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(section, sandbox);
const { buildRealDomainVariationModel, formatVariationNumber,
    classifyVariationLimit } = sandbox;
// Model arrays come from the vm realm; compare structurally via JSON.
const eq = (actual, expected) =>
    assert.equal(JSON.stringify(actual), JSON.stringify(expected));
const model = fn => buildRealDomainVariationModel(fn);
const xLabels = m => m.nodes.map(n => n.xLabel);
const signs = m => m.intervals.map(i => i.sign);
const fLabels = m => m.nodes.map(n =>
    n.kind === "discontinuity" || n.kind === "domain"
        ? `${n.leftLabel ?? ""}‖${n.rightLabel ?? ""}` : n.yLabel);

test("x^2 over R: -inf, min 0 at 0, +inf, signs - +", () => {
    const m = model(x => x * x);
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["+∞", "0", "+∞"]);
    eq(signs(m), [-1, 1]);
    assert.equal(m.nodes[1].kind, "min");
    assert.equal(m.truncated, false);
});

test("x^2-4 over R: min -4, not the old [-10,10] endpoints", () => {
    const m = model(x => x * x - 4);
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["+∞", "−4", "+∞"]);
    eq(signs(m), [-1, 1]);
});

test("x^4: flat minimum at 0 is not hidden by huge tail values", () => {
    const m = model(x => x ** 4);
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["+∞", "0", "+∞"]);
    eq(signs(m), [-1, 1]);
});

test("1/x: double bar at 0, limits 0-, -inf, +inf, 0+, signs - -", () => {
    const m = model(x => 1 / x);
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["0⁻", "−∞‖+∞", "0⁺"]);
    eq(signs(m), [-1, -1]);
    assert.equal(m.nodes[1].kind, "discontinuity");
    assert.equal(m.nodes[1].undefined, true);
});

test("1/x^2: pole at 0 with +inf both sides, signs + -", () => {
    const m = model(x => 1 / (x * x));
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["0⁺", "+∞‖+∞", "0⁺"]);
    eq(signs(m), [1, -1]);
});

test("exp(x): 0+ at -inf, +inf at +inf, increasing", () => {
    const m = model(Math.exp);
    eq(xLabels(m), ["−∞", "+∞"]);
    eq(fLabels(m), ["0⁺", "+∞"]);
    eq(signs(m), [1]);
});

test("ln(x): domain ]0,+inf[, double bar at 0, -inf then +inf", () => {
    const m = model(Math.log);
    eq(xLabels(m), ["0", "+∞"]);
    eq(fLabels(m), ["‖−∞", "+∞"]);
    eq(signs(m), [1]);
    assert.equal(m.nodes[0].kind, "domain");
});

test("sqrt(x): domain [0,+inf[, endpoint value 0, no bar", () => {
    const m = model(Math.sqrt);
    eq(xLabels(m), ["0", "+∞"]);
    eq(fLabels(m), ["0", "+∞"]);
    eq(signs(m), [1]);
    assert.equal(m.nodes[0].kind, "endpoint");
    assert.equal(m.nodes[0].undefined, false);
});

test("sqrt(-x): domain ]-inf,0], decreasing to 0", () => {
    const m = model(x => Math.sqrt(-x));
    eq(xLabels(m), ["−∞", "0"]);
    eq(fLabels(m), ["+∞", "0"]);
    eq(signs(m), [-1]);
});

test("rational (x^2-4)/(x-1): pole at 1, always increasing", () => {
    const m = model(x => (x * x - 4) / (x - 1));
    eq(xLabels(m), ["−∞", "1", "+∞"]);
    eq(fLabels(m), ["−∞", "+∞‖−∞", "+∞"]);
    eq(signs(m), [1, 1]);
});

test("x^2/(x-1): local max 0 at 0, pole at 1, local min 4 at 2", () => {
    const m = model(x => x * x / (x - 1));
    eq(xLabels(m), ["−∞", "0", "1", "2", "+∞"]);
    eq(fLabels(m), ["−∞", "0", "−∞‖+∞", "4", "+∞"]);
    eq(signs(m), [1, -1, -1, 1]);
});

test("sin(x) periodic: capped near 0, truncated, no limit at inf", () => {
    const m = model(Math.sin);
    assert.equal(m.truncated, true);
    assert.equal(m.nodes.length, 17);
    assert.equal(m.nodes[0].xLabel, "−∞");
    assert.equal(m.nodes[16].xLabel, "+∞");
    assert.equal(m.nodes[0].yLabel, "—");
    assert.equal(m.nodes[16].yLabel, "—");
    // Symmetric extrema around 0 with values +-1.
    assert.ok(xLabels(m).includes("−π/2"));
    assert.ok(xLabels(m).includes("π/2"));
    eq(m.nodes.slice(1, -1).map(n => n.yLabel),
        Array.from({ length: 15 }, (_, i) => i % 2 ? "−1" : "1"));
});

test("tan(x) periodic: poles capped near 0, signs +, truncated", () => {
    const m = model(Math.tan);
    assert.equal(m.truncated, true);
    assert.equal(m.nodes.length, 17);
    assert.ok(xLabels(m).includes("−π/2"));
    assert.ok(xLabels(m).includes("π/2"));
    assert.ok(xLabels(m).includes("13π/2"));
    assert.ok(m.nodes.slice(1, -1)
        .every(n => n.kind === "discontinuity"));
    eq(signs(m), Array(16).fill(1));
    eq(fLabels(m).slice(1, -1), Array(15).fill("+∞‖−∞"));
});

test("atan(x): horizontal asymptotes -pi/2 and pi/2", () => {
    const m = model(Math.atan);
    eq(xLabels(m), ["−∞", "+∞"]);
    eq(fLabels(m), ["−π/2", "π/2"]);
    eq(signs(m), [1]);
});

test("sqrt(4-x^2): bounded domain [-2,2], max 2 at 0", () => {
    const m = model(x => Math.sqrt(4 - x * x));
    eq(xLabels(m), ["−2", "0", "2"]);
    eq(fLabels(m), ["0", "2", "0"]);
    eq(signs(m), [1, -1]);
});

test("sqrt(x^2-1): two domain components with a gap", () => {
    const m = model(x => Math.sqrt(x * x - 1));
    eq(xLabels(m), ["−∞", "−1", "1", "+∞"]);
    eq(fLabels(m), ["+∞", "0‖", "‖0", "+∞"]);
    eq(signs(m), [-1, null, 1]);
});

test("asin(x): domain [-1,1], values -pi/2 to pi/2", () => {
    const m = model(Math.asin);
    eq(xLabels(m), ["−1", "1"]);
    eq(fLabels(m), ["−π/2", "π/2"]);
    eq(signs(m), [1]);
});

test("abs(x), x^3, constant, linear, 1/(1+x^2)", () => {
    let m = model(Math.abs);
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["+∞", "0", "+∞"]);
    eq(signs(m), [-1, 1]);

    m = model(x => x ** 3);
    eq(xLabels(m), ["−∞", "+∞"]);
    eq(fLabels(m), ["−∞", "+∞"]);
    eq(signs(m), [1]);

    m = model(() => 3);
    eq(fLabels(m), ["3", "3"]);
    eq(signs(m), [0]);

    m = model(x => 2 * x + 1);
    eq(fLabels(m), ["−∞", "+∞"]);
    eq(signs(m), [1]);

    m = model(x => 1 / (1 + x * x));
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["0⁺", "1", "0⁺"]);
    eq(signs(m), [1, -1]);
});

test("extremum far from origin is found in the tails: (x-50)^2", () => {
    const m = model(x => (x - 50) ** 2);
    eq(xLabels(m), ["−∞", "50", "+∞"]);
    eq(fLabels(m), ["+∞", "0", "+∞"]);
    eq(signs(m), [-1, 1]);
});

test("sin(x)/x: removable discontinuity at 0 with limit 1", () => {
    const m = model(x => Math.sin(x) / x);
    const node = m.nodes.find(n => n.xLabel === "0");
    assert.ok(node);
    assert.equal(node.kind, "discontinuity");
    assert.equal(node.leftLabel, "1");
    assert.equal(node.rightLabel, "1");
    assert.equal(m.nodes[0].yLabel, "0");
    assert.equal(m.nodes[m.nodes.length - 1].yLabel, "0");
});

test("nowhere-defined function returns null", () => {
    assert.equal(model(x => Math.sqrt(-1 - x * x)), null);
});

test("server-sample path builds the same table for 1/x and exp", () => {
    const windows = [[-0.2, 0.2], [-2, 2], [-20, 20],
        [-200, -20], [20, 200],
        [-2000, -200], [200, 2000], [-20000, -2000], [2000, 20000],
        [-200000, -20000], [20000, 200000],
        [-2000000, -200000], [200000, 2000000]];
    const sampleWindows = fn => windows.flatMap(([xmin, xmax]) =>
        Array.from({ length: 501 }, (_, i) => {
            const x = xmin + (xmax - xmin) * i / 500;
            const y = fn(x);
            const h = 1e-5 * Math.max(1, Math.abs(x));
            const dy = Number.isFinite(y)
                ? (fn(x + h) - fn(x - h)) / (2 * h) : NaN;
            return {
                x,
                y: Number.isFinite(y) ? y : null,
                dy: Number.isFinite(dy) ? dy : null
            };
        }));
    let m = buildRealDomainVariationModel(null,
        { samples: sampleWindows(x => 1 / x) });
    eq(xLabels(m), ["−∞", "0", "+∞"]);
    eq(fLabels(m), ["0⁻", "−∞‖+∞", "0⁺"]);
    eq(signs(m), [-1, -1]);

    // exp overflow samples arrive as null and must read as +inf,
    // not as a domain boundary near 709.
    m = buildRealDomainVariationModel(null,
        { samples: sampleWindows(Math.exp) });
    eq(xLabels(m), ["−∞", "+∞"]);
    eq(fLabels(m), ["0⁺", "+∞"]);
    eq(signs(m), [1]);
});

test("classifyVariationLimit: divergence, convergence, oscillation", () => {
    assert.equal(classifyVariationLimit([10, 100, 1000, 10000]).label, "+∞");
    assert.equal(classifyVariationLimit([4.6, 6.9, 9.2, 11.5]).label, "+∞");
    assert.equal(classifyVariationLimit([-4.6, -9.2, -13.8]).label, "−∞");
    assert.equal(classifyVariationLimit([0.1, 0.01, 0.001]).label, "0⁺");
    assert.equal(classifyVariationLimit([-0.1, -0.01, -0.001]).label, "0⁻");
    assert.equal(classifyVariationLimit([1.47, 1.56, 1.57]).label, "π/2");
    assert.equal(classifyVariationLimit([0.5, -0.8, 0.9, -0.2, 0.7]).label, "—");
});

test("UI defaults: x=0, variation opens directly, no values tab", () => {
    const html = fs.readFileSync(
        path.join(__dirname, "..", "index.html"), "utf8");
    assert.match(html, /id="xval" value="0"/);
    assert.ok(!html.includes("valuesTabButton"));
    assert.ok(!html.includes("variationTabButton"));
    assert.match(html, /id="valuesPanel" hidden/);
    assert.ok(!/id="variationPanel"[^>]*hidden/.test(html));
    assert.match(html,
        /id="valuesTableBtn"[^>]*>[\s\S]*?data-i18n="variationTitle"/);
    assert.ok(!source.includes("setTableTab"));
    assert.ok(!source.includes("activeTableTab"));
    // Real domain, not the plotted interval.
    assert.ok(source.includes("buildRealDomainVariationModel"));
    assert.ok(!source.includes("buildVariationModel("));
    assert.match(html, /style\.css\?v=\d+/);
    assert.match(html, /script\.js\?v=\d+/);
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
    assert.ok(!formatVariationNumber(12345).includes("∞"));
});
