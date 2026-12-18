(function loadWasmEngine() {
    let resolveReady;
    let settled = false;
    const ready = new Promise(resolve => {
        resolveReady = resolve;
    });

    const finish = module => {
        if (settled) return;
        settled = true;
        clearTimeout(loadTimer);
        resolveReady(module);
    };
    // A hung wasm_engine.js load must not tax every operation with
    // the full WASM wait forever: settle as unavailable and let the
    // server fallback take over.
    const loadTimer = setTimeout(() => {
        console.warn("C-WASM engine load timed out; using the C server.");
        finish(null);
    }, 5000);

    const module = {
        onRuntimeInitialized() {
            finish(module);
        },
        onAbort(reason) {
            console.warn("C-WASM engine initialization failed.", reason);
            finish(null);
        }
    };
    window.Module = module;
    window.mathWasmReady = ready;

    const script = document.createElement("script");
    script.src = "wasm_engine.js?v=2";
    script.async = true;
    script.onerror = () => {
        console.warn("C-WASM engine is unavailable; using the C server.");
        finish(null);
    };
    document.head.appendChild(script);
})();
