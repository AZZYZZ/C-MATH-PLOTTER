// Unit tests for UX-comfort pure helpers in script.js.
// Run: node --test tests/comfort.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(source.indexOf("// COMFORT START"),
    source.indexOf("// COMFORT END"));
assert.ok(section.length > 500, "comfort extraction markers missing");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(section, sandbox);
const { expressionErrorHint, mergeExpressionHistory,
    sanitizeSavedState, chooseRestoreSource, formatDomainBound } = sandbox;

test("error hint: parentheses problems are named precisely", () => {
    assert.equal(expressionErrorHint("sin()").key, "errEmptyParens");
    assert.equal(expressionErrorHint("sin(x").key, "errUnbalancedOpen");
    assert.equal(expressionErrorHint("sin(x))").key, "errUnbalancedClose");
    assert.equal(expressionErrorHint("(x+1").key, "errUnbalancedOpen");
});

test("error hint: trailing and doubled operators", () => {
    assert.equal(expressionErrorHint("x+").key, "errTrailingOperator");
    assert.equal(expressionErrorHint("2*").key, "errTrailingOperator");
    assert.equal(expressionErrorHint("x^^2").key, "errDoubleOperator");
    assert.equal(expressionErrorHint("x//2").key, "errDoubleOperator");
});

test("error hint: unknown function gets a suggestion", () => {
    const arcsin = expressionErrorHint("arcsin(x)");
    assert.equal(arcsin.key, "errFunctionSuggestion");
    assert.equal(arcsin.suggestion, "asin(x)");
    const foo = expressionErrorHint("foo(x)");
    assert.equal(foo.key, "errUnknownFunction");
    assert.equal(foo.name, "foo");
    assert.equal(expressionErrorHint("sin(x)/x").key, "errGeneric");
    assert.equal(expressionErrorHint("").key, "errGeneric");
});

test("history merge: newest first, deduped, capped at 8", () => {
    assert.deepEqual(
        [...mergeExpressionHistory(["x", "sin(x)"], ["ln(x)", "x"])],
        ["ln(x)", "x", "sin(x)"]);
    const many = Array.from({ length: 12 }, (_, i) => `x+${i}`);
    assert.equal(mergeExpressionHistory(many, ["x^2"]).length, 8);
    assert.equal(mergeExpressionHistory(many, ["x^2"])[0], "x^2");
    assert.deepEqual([...mergeExpressionHistory(null, ["", "  "])], []);
    assert.deepEqual(
        [...mergeExpressionHistory(["x"], ["x", "x"])], ["x"]);
});

test("saved state sanitize: valid state passes, junk rejected", () => {
    const ok = sanitizeSavedState({
        f: " sin(x)/x ", g: "", xmin: -5, xmax: 5, xval: 1,
        angle: "deg"
    });
    assert.equal(ok.f, "sin(x)/x");
    assert.equal(ok.angle, "deg");
    assert.equal(sanitizeSavedState(null), null);
    assert.equal(sanitizeSavedState({ f: "" }), null);
    assert.equal(sanitizeSavedState({ f: "x".repeat(2000) }), null);
    const badBounds = sanitizeSavedState({ f: "x", xmin: 10, xmax: -10 });
    assert.deepEqual([badBounds.xmin, badBounds.xmax], [-10, 10]);
    assert.equal(sanitizeSavedState({ f: "x", angle: "grad" }).angle, "rad");
});

test("restore precedence: share URL beats saved state", () => {
    const saved = sanitizeSavedState({ f: "x^2" });
    assert.equal(chooseRestoreSource(true, saved), "share");
    assert.equal(chooseRestoreSource(false, saved), "saved");
    assert.equal(chooseRestoreSource(false, null), "none");
});

test("domain bound: clean short formatting for the canvas badge", () => {
    assert.equal(formatDomainBound(-10.63509435), "-10.64");
    assert.equal(formatDomainBound(9.364905656), "9.36");
    assert.equal(formatDomainBound(-10), "-10");
    assert.equal(formatDomainBound(0.0001), "1e-4");
    assert.equal(formatDomainBound(-0.001), "-1e-3");
});

test("entry: no function pre-filled or auto-plotted on load", () => {
    // Abdelaziz: user writes his own f(x) first. restoreLastState
    // must not put the saved expression back into the field, and
    // the only load-time plot is the share-link path.
    const restore = source.slice(source.indexOf("function restoreLastState()"),
        source.indexOf("function refreshComfortLanguage()"));
    assert.ok(!restore.includes("exprInput.value ="),
        "restoreLastState must not pre-fill f(x)");
    assert.ok(!restore.includes("gExprInput.value ="),
        "restoreLastState must not pre-fill g(x)");
    assert.ok(!restore.includes("fetchAndPlot"),
        "restoreLastState must not plot");
    const init = source.slice(source.indexOf("loadExpressionHistory();"));
    assert.ok(init.includes("restoreSharedGraphState();"));
    assert.ok(init.includes("restoreLastState();"));
});

test("graph visibility: scroll only when graph not mostly visible", () => {
    const { graphMostlyVisible } = sandbox;
    // Desktop side-by-side: graph fully in view -> no scroll.
    assert.equal(graphMostlyVisible(100, 700, 900), true);
    // Mobile: graph below the fold -> scroll.
    assert.equal(graphMostlyVisible(900, 1500, 800), false);
    // Graph taller than screen but filling it -> no scroll.
    assert.equal(graphMostlyVisible(-200, 1000, 800), true);
    // Only a sliver visible -> scroll.
    assert.equal(graphMostlyVisible(700, 1300, 800), false);
    assert.equal(graphMostlyVisible(0, 0, 800), false);
});

test("sticky plot bar: mobile + plotter in view, hidden in dialogs/fullscreen, shown with keypad", () => {
    const { stickyPlotBarShouldShow, formatViewBound } = sandbox;
    const base = { mobile: true, plotterInView: true,
        functionMode: true, dialogOpen: false,
        fullscreen: false, keypadOpen: false };
    assert.equal(stickyPlotBarShouldShow(base), true);
    assert.equal(stickyPlotBarShouldShow({ ...base, mobile: false }), false);
    assert.equal(stickyPlotBarShouldShow({ ...base, plotterInView: false }), false);
    assert.equal(stickyPlotBarShouldShow({ ...base, functionMode: false }), false);
    assert.equal(stickyPlotBarShouldShow({ ...base, dialogOpen: true }), false);
    assert.equal(stickyPlotBarShouldShow({ ...base, fullscreen: true }), false);
    // Plot stays reachable while writing with the math keypad.
    assert.equal(stickyPlotBarShouldShow({ ...base, keypadOpen: true }), true);
    assert.equal(formatViewBound(-10.63509435), "-10.6351");
    assert.equal(formatViewBound(3.887886395), "3.8879");
    assert.equal(formatViewBound(-10), "-10");
    assert.equal(formatViewBound(0.000012345), "0.00001234");
    // Bar state refreshes on dialog close + scroll (Terms bug).
    assert.ok(source.includes('addEventListener("close", scheduleStickyPlotBar, true)'));
    assert.ok(source.includes('addEventListener("scroll", scheduleStickyPlotBar'));
    assert.ok(source.includes("visualViewport"));
});
