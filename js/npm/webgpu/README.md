![npm](https://img.shields.io/npm/v/@rive-app/webgpu)
# Rive

> **Experimental.** `@rive-app/webgpu` is an early release for trying out WebGPU. Its behaviour and requirements may change in any release, including patch releases, so pin an exact version. For production, use [`@rive-app/webgl2`](https://www.npmjs.com/package/@rive-app/webgl2) or [`@rive-app/canvas`](https://www.npmjs.com/package/@rive-app/canvas).

High-level Rive API using WebGPU and the Rive Renderer, with threads on cross-origin isolated pages. Needs a browser with WebGPU. Please see https://github.com/rive-app/rive-wasm for a list of all the available web runtimes and their details.

[Rive](https://rive.app) is an agent-native 2D and 3D engine for games, apps, and interactive UI. Use it as your whole engine, or add it to the products you already have. Build with your coding agent through the [Rive CLI](https://rive.app/agents), or draw, rig, and animate by hand with the professional design and animation tools in the [Rive Editor](https://rive.app/editor). Both work on the same files. Open-source runtimes, no royalties or runtime fees. Rive files (`.riv`) play natively on web, mobile, desktop, game engines, consoles, smart TVs, and cars.

```
npm install @rive-app/webgpu
```

[Getting Started](https://github.com/rive-app/rive-wasm#getting-started)

## Requirements and caveats

- Needs a browser with WebGPU (`navigator.gpu`). There is no fallback to WebGL2 or Canvas2D: without a WebGPU adapter the runtime fails to load with an error. Use `@rive-app/webgl2` where WebGPU may be missing.
- On cross origin isolated pages (`Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`) it loads a threaded build: script jobs run on worker threads. Calling `RuntimeLoader.setReplayWorker(true)` before the runtime loads also makes instances created with `enableGPUCanvas: true` replay on one worker shared by the page, as in `@rive-app/webgl2-threads`; `useReplayWorker: false` keeps one instance on the page. Unlike that package, the worker is off by default. Other pages get the build without threads. Both builds include scripts' `fetch()`.
- Draws with 4x MSAA, as `@rive-app/webgl2` does on almost every browser, so content looks the same in both packages. `enableInkbleed: true` opts in to inkbleed instead, which is faster but fills every path with the clockwise fill rule (even-odd holes fill in).
- The device is requested with every feature the browser offers and default limits. A canvas larger than the device's maximum texture size (8192 by default) draws smaller, scaled evenly, and its `width` and `height` change to the size drawn.
- If the GPU device is lost, instances created afterwards get a new device. Existing instances drawing on the page stay blank until they are recreated; ones drawing on the replay worker redraw on the new device.
- Each canvas has its own render context, which costs memory and startup time per canvas. `useOffscreenRenderer` has no effect.
- A canvas drawn by the replay worker keeps its render context (around 1.5 MB) for the canvas's lifetime, not the instance's, so a new instance on the same canvas starts without recompiling. Destroying an instance doesn't free it; the browser frees it after the `<canvas>` element is garbage collected. Pages that create and discard many canvases should reuse canvases instead.

## Build with your agent

Paste this into Claude Code, Codex, Cursor, or any agent that runs commands on your computer:

```text
Install the Rive CLI from rive.app/cli. Build an interactive hero for my website as a Rive file and add it to the page with the Rive web runtime.
```

Your agent installs the [Rive CLI](https://rive.app/agents), writes the scene, and opens a preview window that rebuilds every time it saves. Keep giving it notes, or open the same file in the [Rive Editor](https://editor.rive.app/) and shape it by hand. Trying it needs no account. Writing the `.riv` that ships on your site needs a free Rive account. Free exports play a short Rive splash screen; [paid plans](https://rive.app/pricing) export without it. See [Getting started with the Rive CLI](https://rive.app/docs/cli/getting-started).
