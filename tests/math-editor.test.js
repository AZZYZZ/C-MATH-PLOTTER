// DOM-stub tests for the Desmos-style math editor in script.js.
// Run: node --test tests/math-editor.test.js
//
// The editor + typesetter sections are extracted from script.js and
// evaluated against a minimal DOM stub, so the tests always exercise
// the shipped code without a browser.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(
    path.join(__dirname, "..", "script.js"), "utf8");
const section = source.slice(
    source.indexOf("// MATH TYPESET START"),
    source.indexOf("// MATH EDITOR END"));

class StubElement {
    constructor(id) {
        this.id = id;
        this.innerHTML = "";
        this.scrollLeft = 0;
        this.clientWidth = 400;
        this.listeners = new Map();
        this.classList = {
            _set: new Set(),
            toggle(name, force) {
                if (force) this._set.add(name);
                else this._set.delete(name);
            },
            contains(name) { return this._set.has(name); }
        };
    }
    addEventListener(type, handler) {
        if (!this.listeners.has(type)) this.listeners.set(type, []);
        this.listeners.get(type).push(handler);
    }
    dispatchEvent(event) {
        for (const handler of this.listeners.get(event.type) || []) {
            handler(event);
        }
        return true;
    }
    querySelectorAll() { return []; }
    contains() { return false; }
    focus() {}
}

function makeEditor() {
    const element = new StubElement("exprInput");
    assert.ok(section.length > 1000, "extraction markers missing in script.js");
const sandbox = {
        console,
        Event: class Event {
            constructor(type, options) {
                this.type = type;
                Object.assign(this, options);
            }
        },
        document: {
            activeElement: null,
            addEventListener() {},
            querySelector() { return null; }
        },
        window: { getSelection() { return null; } },
        mathEditorStates: new WeakMap()
    };
    vm.createContext(sandbox);
    vm.runInContext(section, sandbox);
    const state = sandbox.setupMathEditor(element);
    return { element, state, sandbox };
}

function keydown(element, key, options = {}) {
    element.dispatchEvent({
        type: "keydown", key,
        ctrlKey: false, metaKey: false, altKey: false, shiftKey: false,
        ...options,
        preventDefault() { this.defaultPrevented = true; }
    });
}

function beforeInput(element, data) {
    element.dispatchEvent({
        type: "beforeinput", inputType: "insertText", data,
        preventDefault() { this.defaultPrevented = true; }
    });
}

// Simulate one physical keypress in a browser that fires both
// keydown and beforeinput for it.
function press(element, key) {
    keydown(element, key);
    beforeInput(element, key);
}

function type(element, text) {
    for (const character of text) press(element, character);
}

test("typing x-e^(x^2) keeps plain value, display has no ^", () => {
    const { element } = makeEditor();
    type(element, "x-e^(x^2)");
    assert.equal(element.value, "x-e^(x^2)");
    assert.ok(!element.innerHTML.includes("^"));
});

test("operator mid-exponent exits exponent, single operator", () => {
    const { element } = makeEditor();
    type(element, "x^12");
    element.setSelectionRange(3, 3); // caret after the 1
    press(element, "+");
    press(element, "3");
    assert.equal(element.value, "x^12+3");
});

test("regression: beforeinput echo does not double the operator", () => {
    // x^12, caret after 1, then + (keydown + beforeinput echo), then 3
    // used to yield x^12++3.
    const { element } = makeEditor();
    element.value = "x^12";
    element.setSelectionRange(3, 3);
    keydown(element, "+");
    assert.equal(element.value, "x^12+");
    beforeInput(element, "+"); // browser echo of the same keypress
    assert.equal(element.value, "x^12+");
    press(element, "3");
    assert.equal(element.value, "x^12+3");
});

test("genuine fast double operator still inserts twice", () => {
    const { element } = makeEditor();
    type(element, "x");
    press(element, "+");
    press(element, "+");
    assert.equal(element.value, "x++");
});

test("beforeinput-only typing (mobile keyboard) inserts once", () => {
    const { element } = makeEditor();
    beforeInput(element, "x");
    beforeInput(element, "^");
    beforeInput(element, "2");
    assert.equal(element.value, "x^2");
});

test("ArrowRight exits exponent", () => {
    const { element } = makeEditor();
    type(element, "x^12");
    element.setSelectionRange(3, 3);
    keydown(element, "ArrowRight");
    assert.equal(element.selectionStart, 4);
});

test("operator inside parenthesized exponent stays inside", () => {
    const { element } = makeEditor();
    type(element, "e^(x");
    press(element, "+");
    press(element, "1");
    assert.equal(element.value, "e^(x+1");
});

test("backspace deletes, clear via value set hides nothing", () => {
    const { element } = makeEditor();
    type(element, "sin^2(x)");
    keydown(element, "Backspace");
    assert.equal(element.value, "sin^2(x");
    element.value = "";
    assert.equal(element.value, "");
    assert.equal(element.innerHTML, "");
});

test("paste inserts plain text once", () => {
    const { element } = makeEditor();
    element.dispatchEvent({
        type: "paste",
        clipboardData: { getData: () => "x^2+1" },
        preventDefault() {}
    });
    assert.equal(element.value, "x^2+1");
});

test("copy yields plain syntax", () => {
    const { element } = makeEditor();
    element.value = "x^2";
    element.setSelectionRange(0, 3);
    let copied = null;
    element.dispatchEvent({
        type: "copy",
        clipboardData: { setData: (type, text) => { copied = text; } },
        preventDefault() {}
    });
    assert.equal(copied, "x^2");
});

test("undo/redo round-trip", () => {
    const { element } = makeEditor();
    type(element, "x^2");
    keydown(element, "z", { ctrlKey: true });
    assert.equal(element.value, "x^");
    keydown(element, "y", { ctrlKey: true });
    assert.equal(element.value, "x^2");
});

test("multiplication displays as middle dot", () => {
    const { element } = makeEditor();
    type(element, "2*x");
    assert.equal(element.value, "2*x");
    assert.ok(element.innerHTML.includes("·"));
    assert.ok(!element.innerHTML.includes("*"));
});

test("XSS input is escaped in display", () => {
    const { element } = makeEditor();
    element.value = "<img src=x onerror=alert(1)>";
    assert.ok(!element.innerHTML.includes("<img"));
});

test("maxlength cap respected", () => {
    const { element } = makeEditor();
    element.value = "x".repeat(1100);
    assert.equal(element.value.length, 1024);
});

test("regression: MAX_EXPRESSION_LENGTH declared before editor setup", () => {
    // setupMathEditor() reads MAX_EXPRESSION_LENGTH at startup. When
    // the const was declared after the setup calls, it was still in
    // its temporal dead zone and typeof threw a ReferenceError,
    // killing the whole script (toolbar never moved into the graph
    // heading, header overflowed on mobile). The extracted-section
    // sandbox above cannot see this, so assert source order.
    const declaration = source.indexOf("const MAX_EXPRESSION_LENGTH");
    const firstSetup = source.indexOf("setupMathEditor(exprInput)");
    assert.ok(declaration !== -1, "MAX_EXPRESSION_LENGTH declaration missing");
    assert.ok(firstSetup !== -1, "setupMathEditor(exprInput) call missing");
    assert.ok(declaration < firstSetup,
        "MAX_EXPRESSION_LENGTH must be declared before setupMathEditor runs");
});
