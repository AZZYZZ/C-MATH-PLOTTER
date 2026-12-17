FROM emscripten/emsdk:latest AS wasm-builder

WORKDIR /src
COPY programme.c .
RUN emcc programme.c -O3 --no-entry -s WASM=1 \
    -s EXPORTED_FUNCTIONS='["_wasm_eval_point","_wasm_eval_batch","_wasm_eval_point_params","_wasm_eval_batch_params","_malloc","_free"]' \
    -s EXPORTED_RUNTIME_METHODS='["ccall","cwrap","HEAPF64","HEAPU8","lengthBytesUTF8","stringToUTF8"]' \
    -s ALLOW_MEMORY_GROWTH=1 -lm -o wasm_engine.js

FROM debian:bookworm-slim AS server-builder

RUN apt-get update \
    && apt-get install -y --no-install-recommends gcc libc6-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /src
COPY programme.c .
RUN gcc -O2 -Wall -Wextra programme.c -o server -lm -pthread

FROM debian:bookworm-slim

WORKDIR /app
COPY --from=server-builder /src/server ./server
COPY --from=wasm-builder /src/wasm_engine.js /src/wasm_engine.wasm ./
COPY index.html style.css script.js wasm_loader.js favicon.png robots.txt sitemap.xml manifest.webmanifest ./

ENV PORT=8080
EXPOSE 8080
USER nobody
CMD ["./server"]
