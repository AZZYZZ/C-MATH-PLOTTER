# C-Math Plotter

> A high-precision scientific graphing and numerical analysis workbench powered by a native C backend and a zero-dependency, Apple-inspired Light Mode web frontend.

[![Live Demo](https://img.shields.io/badge/Live-Demo-0A84FF?style=flat-square)](https://c-math-plotter.onrender.com)
[![Language](https://img.shields.io/badge/Language-C11%20%7C%20Vanilla%20JS-6E6E73?style=flat-square)](#architecture--project-structure)
[![Version](https://img.shields.io/badge/Version-v2.2.0-6E6E73?style=flat-square)](#overview)
[![License](https://img.shields.io/badge/License-Proprietary-lightgrey?style=flat-square)](#license)
[![Live Status](https://img.shields.io/badge/Live-Online-34C759?style=flat-square)](https://c-math-plotter.onrender.com)

**[Open the live demo](https://c-math-plotter.onrender.com)**

The free Render instance may take approximately 30 seconds to wake up after inactivity.

## Overview

C-Math Plotter v2.2.0 combines a hand-written recursive-descent expression parser in C with a responsive Canvas-based interface. The native server evaluates expressions, computes numerical derivatives and integrals, generates sampled curves and sequences, and serves the complete frontend from the same process.

## Key Features

### Functions Workbench: $f(x)$ and $g(x)$

- Plot one or two functions with independent $f(x)$ and $g(x)$ expressions.
- Evaluate $f'(x)$ and $g'(x)$ numerically, including dashed derivative curves.
- Analyze $f''(x)$, classify local concavity, and estimate inflection points.
- Compute signed definite integrals with Simpson's rule and visualize the shaded area.
- Draw the tangent line at the selected $x$ value.
- Locate roots of $f(x)=0$ and intersections where $f(x)=g(x)$ within the visible range.
- Configure dynamic parameters $a$ and $b$, RAD/DEG angle modes, and automatic or manual Y bounds.
- Render the Y-axis linearly; a logarithmic Y-scale mode is not implemented in v2.2.0.
- Use automatic integration bounds from the current view or set fixed $x_1$ and $x_2$ bounds.

### Numeric Sequences: $(u_n)$

- Evaluate and plot explicit sequences, $u_n=f(n)$.
- Evaluate and plot recursive sequences, $u_{n+1}=f(u_n)$, from an initial $u_0$.
- Inspect the evaluated term, final term, and a scrollable term table.
- Calculate up to 500 terms per request.

### Interactive Canvas and Workbench Tools

- Pan with a mouse or one finger; zoom with the wheel, zoom buttons, or a two-finger pinch.
- Inspect coordinates by hovering with a mouse or tapping the graph on touch devices.
- Highlight visible Y-axis intercepts, roots, and function intersections automatically.
- Use native fullscreen mode with a CSS fallback where the Fullscreen API is unavailable.
- Open the **Tableau de variation** / **Variation Table** directly from the graph toolbar: sign of f′(x) and variation arrows over the real domain of f, from −∞ to +∞ wherever f is defined, with double bars at excluded values and one-sided limits, exportable as PNG. The table is computed numerically (dense core sampling plus decade tails); periodic functions show the critical points nearest 0 (15 max) with a note.
- Enter expressions with the built-in virtual math keyboard.
- Start from presets and reuse up to five recent expressions stored in browser local storage.
- Export the current graph as a crisp PNG with a solid background and equation watermark, or export sampled function data as CSV.
- Copy a shareable URL that restores the expressions, graph settings, analysis toggles, and display mode.
- Reset the graph view and toggle the grid or shaded integration area.

### Apple-Inspired Light Mode and Bilingual UI

- Sculpted rounded panels, restrained shadows, and a responsive control-first layout.
- `Inter` and `JetBrains Mono` typography with tabular numerals.
- Instant French/English switching with the language preference persisted locally.
- On mobile widths, plotting actions automatically scroll the workbench to the graph.

### Security and Performance

- Native C HTTP server for both static assets and numerical evaluation.
- Strict request-line, URL-decoding, parameter, expression, and numeric validation.
- Request-size limits, socket timeouts, bounded output buffers, and a 500-term sequence cap.
- Security headers including a restrictive Content Security Policy and anti-framing controls.
- No npm packages, frontend framework, database, or application secrets.
- The frontend requests Google Fonts for typography but has system-font fallbacks; its JavaScript and CSS are otherwise self-contained.

## Supported Math Syntax

| Category | Syntax | Examples |
| --- | --- | --- |
| Operators | `+`, `-`, `*`, `/`, `^` | `x^2 - 3*x + 2` |
| Implicit multiplication | Adjacent factors | `2x`, `3sin(x)`, `(x+1)(x-1)` |
| Grouping | `( )` | `(x+1)^2` |
| Variables | `x`, `n`, `u`, `a`, `b` | `a*sin(b*x)` |
| Constants | `pi`, `e` | `sin(pi/2)` |
| Functions | `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sqrt`, `abs`, `ln`, `log`, `exp` | `exp(-x)*sin(x)` |

Function and constant names are case-insensitive. Decimal values use a period in the engine syntax (the web UI also accepts a decimal comma, e.g. `1,5`). `log` is base 10 and `ln` is the natural logarithm. Trigonometric functions use RAD or DEG according to the selected angle mode; `asin`/`acos`/`atan` return angles in the selected mode. Function-power notation works as in mathematics: `sin^2(x)` is `(sin(x))^2`, and `tan^-1(x)` is `1/tan(x)`, not `atan(x)`.

## Architecture and Project Structure

```text
C-MATH-PLOTTER/
├── programme.c       # C11 parser, numerical analysis, HTTP server, and API routes
├── index.html        # Semantic UI, controls, dialogs, guide, and localized content
├── style.css         # Apple-inspired Light Mode and responsive layout
├── script.js         # API client, Canvas rendering, interactions, exports, and persistence
├── Dockerfile        # Multi-stage Debian build and minimal runtime image
├── favicon.png       # Application icon
├── robots.txt        # Search-engine crawler directives
├── sitemap.xml       # Public sitemap
└── README.md
```

The same C engine is compiled to WebAssembly for in-browser evaluation (the primary path) and into the native server. When WASM is unavailable, the browser falls back to `GET /plot` or `GET /sequence` requests on the C server, which validates the query parameters, evaluates the expression, and returns JSON. `script.js` renders curves, derivatives, analysis markers, integration areas, and sequences on the Canvas. The server also serves the frontend assets and the health endpoint.

### HTTP Routes

| Route | Purpose |
| --- | --- |
| `GET /` or `GET /index.html` | Serve the application |
| `GET /style.css` | Serve styles |
| `GET /script.js` | Serve frontend logic |
| `GET /favicon.png` | Serve the application icon |
| `GET /robots.txt` | Serve crawler directives |
| `GET /sitemap.xml` | Serve the public sitemap |
| `GET /manifest.webmanifest` | Serve the PWA manifest |
| `GET /wasm_loader.js`, `/wasm_engine.js`, `/wasm_engine.wasm` | Serve the WebAssembly engine |
| `GET /health` | Return `{"status":"ok"}` for uptime monitoring |
| `GET /plot` | Evaluate a function and return values, derivatives, integral, and sampled points |
| `GET /sequence` | Evaluate explicit or recursive numeric sequences |

The server listens on `0.0.0.0` and reads the `PORT` environment variable, defaulting to `8080`. It accepts only `GET` requests and rejects request bodies.

## Local Build and Run

### Linux / macOS

```sh
gcc -O2 programme.c -o server -lm -pthread && ./server
```

### Windows (MinGW/GCC)

```powershell
gcc -O2 programme.c -o server.exe -lws2_32 -lm && server.exe
```

### Docker

```sh
docker build -t c-math-plotter .
docker run -p 8080:8080 c-math-plotter
```

Open [http://localhost:8080](http://localhost:8080) after startup.

## Interaction Reference

| Action | Input |
| --- | --- |
| Plot a function or sequence | `Enter` in a relevant expression or parameter field, or the plot button |
| Close a dialog or CSS fullscreen view | `Escape` |
| Pan the graph | Drag with a mouse or one finger |
| Zoom around the pointer | Mouse wheel |
| Zoom or pan on touch devices | Two-finger pinch or one-finger drag |
| Use the math keyboard | Select a key; the insertion point follows the active expression field |

## Deployment and Contact

The included multi-stage [`Dockerfile`](Dockerfile) builds the C server on Debian and runs it as the unprivileged `nobody` user. The production deployment is hosted on Render as a Docker Web Service at [c-math-plotter.onrender.com](https://c-math-plotter.onrender.com).

- Repository: [AZZYZZ/C-MATH-PLOTTER](https://github.com/AZZYZZ/C-MATH-PLOTTER)
- Contact: [c.math.plotter@gmail.com](mailto:c.math.plotter@gmail.com)

## License

Proprietary — © 2026 Abdelaziz Jaairi, all rights reserved. See [LICENSE](LICENSE). Viewing and using the publicly hosted application through its official website is permitted; reuse of the source code, design, or content requires prior written permission.
