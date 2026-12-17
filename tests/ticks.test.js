// Unit tests for adaptive nice-tick selection in script.js.
// Run: node --test tests/ticks.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(
    source.indexOf("// TICKS START"),
    source.indexOf("// TICKS END"));
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(section, sandbox);
const { getTicksForPixels, getIntegerTicksForPixels, minorDivisions,
    clampLabelBox, stripFadeState } = sandbox;

const isNice = step => {
    const mantissa = step / Math.pow(10, Math.floor(Math.log10(step)));
    return [1, 2, 5].some(m => Math.abs(mantissa - m) < 1e-9);
};
const spacingPx = (min, max, plotPx, step) => plotPx * step / (max - min);

test("desktop default view: nice step, ~65-80px spacing target", () => {
    // 900px canvas, plot width ~824, x in [-10,10], target 72px
    const { step, ticks } = getTicksForPixels(-10, 10, 824, 72);
    assert.ok(isNice(step), step);
    const px = spacingPx(-10, 10, 824, step);
    assert.ok(px >= 45 && px <= 120, px);
    assert.ok(ticks.includes(0));
    assert.ok(ticks[0] >= -10 && ticks[ticks.length - 1] <= 10);
});

test("mobile width: fewer ticks than desktop, still nice", () => {
    const desktop = getTicksForPixels(-10, 10, 824, 72);
    const mobile = getTicksForPixels(-10, 10, 330, 60);
    assert.ok(isNice(mobile.step), mobile.step);
    assert.ok(mobile.ticks.length < desktop.ticks.length,
        `${mobile.ticks.length} !< ${desktop.ticks.length}`);
    const px = spacingPx(-10, 10, 330, mobile.step);
    assert.ok(px >= 40 && px <= 110, px);
});

test("zoomed in and out keep nice steps", () => {
    for (const [min, max] of [[-0.01, 0.01], [-3, 7], [-1000, 1000], [0, 1e6]]) {
        const { step, ticks } = getTicksForPixels(min, max, 800, 72);
        assert.ok(isNice(step), `${min}..${max} step ${step}`);
        assert.ok(ticks.length >= 2 && ticks.length <= 40, ticks.length);
    }
});

test("integer ticks for sequences are integers >= 1 apart", () => {
    const { step, ticks } = getIntegerTicksForPixels(-2, 30, 800, 72);
    assert.ok(step >= 1 && Number.isInteger(step), step);
    assert.ok(ticks.every(Number.isInteger));
});

test("invalid inputs return empty", () => {
    assert.equal(getTicksForPixels(5, 5, 800, 72).ticks.length, 0);
    assert.equal(getTicksForPixels(-10, 10, 0, 72).ticks.length, 0);
    assert.equal(getIntegerTicksForPixels(0, 10, 800, 0).ticks.length, 0);
});

test("minor divisions: desktop 5, mobile 2 or hidden when dense", () => {
    assert.equal(minorDivisions(72, 900), 5);
    assert.equal(minorDivisions(60, 390), 2);
    assert.equal(minorDivisions(40, 390), 0);
    assert.equal(minorDivisions(20, 900), 0);
    assert.equal(minorDivisions(0, 900), 0);
});

test("label pill clamped fully inside canvas at every edge", () => {
    // right-edge "10": center on the plot edge, 905px fullscreen canvas
    const pillW = 24, pillH = 17;
    for (const [cx, cy, w, h] of [
        [905 - 18, 300, 905, 423],   // right edge, fullscreen
        [18, 300, 905, 423],         // left edge
        [450, 4, 905, 423],          // top edge
        [450, 423, 905, 423],        // bottom edge
        [375 - 14, 200, 375, 320],   // right edge, mobile 375px
        [390 - 14, 200, 390, 320],   // right edge, mobile 390px
        [14, 200, 375, 320]          // left edge, mobile
    ]) {
        const { x, y } = clampLabelBox(cx, cy, pillW, pillH, w, h);
        assert.ok(x >= 6 && x + pillW <= w - 6, `x=${x} w=${w}`);
        assert.ok(y >= 6 && y + pillH <= h - 6, `y=${y} h=${h}`);
    }
    // interior label untouched
    const inner = clampLabelBox(450, 200, pillW, pillH, 905, 423);
    assert.equal(inner.x, 450 - pillW / 2);
    assert.equal(inner.y, 200 - pillH / 2);
});

test("strip fade only while content hidden sideways", () => {
    assert.equal(stripFadeState(0, 1200, 900).left, false);
    assert.equal(stripFadeState(0, 1200, 900).right, true);          // start: more right
    assert.equal(stripFadeState(150, 1200, 900).left, true);
    assert.equal(stripFadeState(150, 1200, 900).right, true);           // middle: both
    assert.equal(stripFadeState(300, 1200, 900).left, true);
    assert.equal(stripFadeState(300, 1200, 900).right, false);          // end: no right fade
    assert.equal(stripFadeState(0, 880, 900).left, false);
    assert.equal(stripFadeState(0, 880, 900).right, false);         // no overflow
    assert.equal(stripFadeState(0, 0, 0).left, false);
    assert.equal(stripFadeState(0, 0, 0).right, false);         // hidden strip
});
