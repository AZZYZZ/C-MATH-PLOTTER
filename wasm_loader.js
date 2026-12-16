(function loadWasmEngine() {
    let resolveReady;
    let settled = false;
    const ready = new Promise(resolve => {
        resolveReady = resolve;
    });

    const finish = module => {
        if (settled) return;
        settled = true;
        resolveReady(module);
    };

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
    script.src = "wasm_engine.js";
    script.async = true;
    script.onerror = () => {
        console.warn("C-WASM engine is unavailable; using the C server.");
        finish(null);
    };
    document.head.appendChild(script);
})();
