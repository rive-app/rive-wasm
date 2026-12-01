# @rive-app/webgpu-advanced (not published)
The low-level Rive API drawn with WebGPU. This folder is build output that `@rive-app/webgpu` bundles as its build without threads; it is not published to npm yet (`"private": true`). Use [`@rive-app/webgpu`](../webgpu/README.md).

## Requirements and caveats

- Needs a browser with WebGPU (`navigator.gpu`). The module requests the device before it resolves and fails to load without a WebGPU adapter; there is no fallback to WebGL2.
- `initWebGPU()` resolves with the device new renderers draw with. After a device loss, await it before calling `makeRenderer()` again; renderers made before the loss stay blank.
- Draws with 4x MSAA, as WebGL2 does, with default device limits; `setInkbleed(true)` opts in to inkbleed. Each `makeRenderer()` canvas gets its own render context, and the `useOffscreenRenderer` argument is ignored.
