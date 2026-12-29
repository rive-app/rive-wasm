// The device every renderer draws with, requested before the module resolves
// so makeRenderer() stays synchronous as in the other builds. A device the host
// sets on Module.preinitializedWebGPUDevice before load is used instead. When
// it is lost, a new one is requested for the renderers made after; existing
// ones keep the lost device and draw nothing.
let pendingWebGPUDevice = null;
// The device last handed to the module, which new renderers draw with.
let moduleWebGPUDevice = null;
// By device: whether it rejects a viewport that reaches past its target
// (riveViewportMustFitTarget). A device never probed counts as accepting one.
const riveViewportProbes = new WeakMap();

// The second argument of _riveWebGPUSetDevice for `device`.
function riveViewportMustFit(device) {
  return riveViewportProbes.get(device) ? 1 : 0;
}

// Whether canvases here present BGRA rather than RGBA textures.
function riveCanvasPrefersBGRA() {
  return navigator["gpu"]["getPreferredCanvasFormat"]() === "bgra8unorm";
}

// The size a canvas of width x height draws at: scaled evenly to fit max, as
// WebGPURenderer::resize does in C++. A side of 0 stays 0, so Rive still sizes
// a canvas that has no size of its own; the renderer draws it at 1 pixel.
function riveFitCanvasSize(width, height, max) {
  const scale = Math.min(1, max / Math.max(width, 1), max / Math.max(height, 1));
  return [
    width && Math.max(1, Math.floor(width * scale)),
    height && Math.max(1, Math.floor(height * scale)),
  ];
}

// The largest texture side the page's device allows.
function riveTextureLimit() {
  const device = Module["preinitializedWebGPUDevice"];
  return device ? device["limits"]["maxTextureDimension2D"] : 8192;
}

// Shrinks a canvas the device can't draw at its size, and tells the
// instance, whose layout may have been taken from the old size.
function riveFitCanvas(canvas, onResized) {
  const width = canvas.width;
  const height = canvas.height;
  const fit = riveFitCanvasSize(width, height, riveTextureLimit());
  if (fit[0] != width || fit[1] != height) {
    canvas.width = fit[0];
    canvas.height = fit[1];
    onResized && onResized(width, height);
  }
}

// Reconfigure the renderer's surface if the canvas size changed.
function riveSyncRendererSize(renderer) {
  const canvas = renderer._canvas;
  if (renderer._width != canvas.width || renderer._height != canvas.height) {
    riveFitCanvas(canvas, renderer._onCanvasSizeLimited);
    renderer.resize(canvas.width, canvas.height);
    renderer._width = canvas.width;
    renderer._height = canvas.height;
  }
}

function requestWebGPUDevice() {
  if (!pendingWebGPUDevice) {
    const request = (async () => {
      const preinitialized = Module["preinitializedWebGPUDevice"];
      if (preinitialized) {
        if (!riveViewportProbes.has(preinitialized)) {
          riveViewportProbes.set(
            preinitialized,
            await riveViewportMustFitTarget(preinitialized)
          );
        }
        return preinitialized;
      }
      const gpu = globalThis.navigator?.["gpu"];
      if (!gpu) {
        throw new Error("Rive: WebGPU is not available in this browser");
      }
      const device = await requestRiveWebGPUDevice(gpu);
      Module["preinitializedWebGPUDevice"] = device;
      return device;
    })();
    request.then(
      (device) => device["lost"].then((info) => webgpuDeviceLost(device, info)),
      // A later call asks again.
      () => {
        if (pendingWebGPUDevice === request) {
          pendingWebGPUDevice = null;
        }
      }
    );
    pendingWebGPUDevice = request;
  }
  return pendingWebGPUDevice;
}

// Requests a device with every feature the adapter offers, on the page's
// thread and on the replay worker alike.
async function requestRiveWebGPUDevice(gpu) {
  let device = await requestDeviceWithout(gpu, null);
  // Safari 27.2 offers clip-distances but cannot compile the vertex shaders the
  // renderer writes them in: every depth-stencil pipeline (MSAA, the default, and inkbleed) then fails
  // and frames render black. Without the feature the renderer clips rectangles
  // through the stencil instead. An adapter makes only one device, so a failed
  // probe asks for a new adapter.
  if (
    device["features"]["has"]("clip-distances") &&
    !(await clipDistancesCompile(device))
  ) {
    device["destroy"]();
    device = await requestDeviceWithout(gpu, "clip-distances");
  }
  riveViewportProbes.set(device, await riveViewportMustFitTarget(device));
  return device;
}

// Resolves true when the device rejects a viewport that reaches past its
// target. The spec once did and Safari still does, and the error fails every
// command recorded with it, so the module then keeps scripts' viewports inside
// their targets. A probe that itself fails resolves false, which leaves
// viewports alone.
async function riveViewportMustFitTarget(device) {
  let texture = null;
  device["pushErrorScope"]("validation");
  try {
    texture = device["createTexture"]({
      "size": [4, 4],
      "format": "rgba8unorm",
      "usage": 0x10, // GPUTextureUsage.RENDER_ATTACHMENT
    });
    const encoder = device["createCommandEncoder"]();
    const pass = encoder["beginRenderPass"]({
      "colorAttachments": [
        {
          "view": texture["createView"](),
          "loadOp": "clear",
          "storeOp": "discard",
        },
      ],
    });
    pass["setViewport"](0, 0, 4.5, 4, 0, 1);
    pass["end"]();
    // Never submitted: finishing an invalid encoder is already the error.
    encoder["finish"]();
  } catch (error) {
    console.warn("Rive: the WebGPU viewport probe failed: " + error);
  }
  const error = await device["popErrorScope"]().catch(() => null);
  texture && texture["destroy"]();
  return !!error;
}

async function requestDeviceWithout(gpu, excludedFeature) {
  const adapter = await gpu["requestAdapter"]({
    "powerPreference": "high-performance",
    // So a WebXR session can show what the device draws, where the page
    // asked for one before loading (RuntimeLoader.setXRCompatible).
    "xrCompatible": !!Module["riveXRCompatible"],
  });
  if (!adapter) {
    throw new Error("Rive: no WebGPU adapter is available");
  }
  // Every feature the adapter offers, since scripts may create textures and
  // pipelines that need any of them, and an unused feature changes nothing.
  // Limits stay at their defaults, so a script sees the same limits on every
  // device that runs it.
  return adapter["requestDevice"]({
    "requiredFeatures": Array.from(adapter["features"]).filter(
      (feature) => feature !== excludedFeature
    ),
  });
}

// Compiles a pipeline that writes clip_distances the way the renderer's
// generated shaders do: into a private struct initialized at module scope,
// then copied into the vertex output. Resolves false when the browser rejects
// it.
async function clipDistancesCompile(device) {
  const code =
    "enable clip_distances;" +
    "struct PerVertex{@builtin(position) p:vec4<f32>," +
    "@builtin(clip_distances) c:array<f32,4>,}" +
    "struct VertexOutput{@builtin(position) p:vec4<f32>," +
    "@builtin(clip_distances) c:array<f32,4>,}" +
    "var<private> v:PerVertex=PerVertex(vec4<f32>(0f,0f,0f,1f)," +
    "array<f32,4>());" +
    "@vertex fn vs(@builtin(vertex_index) i:u32)->VertexOutput{" +
    "v.c[i&3u]=1f;let p=v.p;let c=v.c;return VertexOutput(p,c);}" +
    "@fragment fn fs()->@location(0) vec4<f32>{return vec4<f32>(1f);}";
  try {
    const module = device["createShaderModule"]({ "code": code });
    await device["createRenderPipelineAsync"]({
      "layout": "auto",
      "vertex": { "module": module, "entryPoint": "vs" },
      "fragment": {
        "module": module,
        "entryPoint": "fs",
        "targets": [{ "format": "rgba8unorm" }],
      },
    });
    return true;
  } catch (error) {
    return false;
  }
}

// Renderers made from now on draw with a new device, requested right away.
function webgpuDeviceLost(device, info) {
  // Scripts drawing with it are told, whichever device comes next.
  device === moduleWebGPUDevice &&
    Module["_riveWebGPUDeviceLost"](info["reason"] === "destroyed");
  if (Module["preinitializedWebGPUDevice"] !== device) {
    return;
  }
  console.error("Rive: WebGPU device lost: " + info["message"]);
  Module["preinitializedWebGPUDevice"] = null;
  pendingWebGPUDevice = null;
  // makeRenderer() and initWebGPU() report a failure.
  requestWebGPUDevice().catch(() => {});
}

// Asked for as soon as this runs on a page, so the request overlaps the
// wasm's download and compile instead of following it. A page built as a
// Worker asks in preRun; the module's own threads skip preRun.
if (typeof window !== "undefined") {
  requestWebGPUDevice().catch(() => {});
}

// Worker threads skip preRun, so only the page's thread asks for a device.
Module["preRun"] = [].concat(Module["preRun"] || [], () => {
  addRunDependency("webgpu-device");
  requestWebGPUDevice().then(
    () => removeRunDependency("webgpu-device"),
    (error) => {
      // abort fails the load, then throws.
      try {
        abort(error["message"]);
      } catch {}
    }
  );
});

const webgpuOnRuntimeInitialized = Module["onRuntimeInitialized"];

Module["onRuntimeInitialized"] = function () {
  // If an initialize function is already configured, execute that first.
  webgpuOnRuntimeInitialized && webgpuOnRuntimeInitialized();

  // Resolves with the device new renderers draw with: the one requested
  // before the module resolved, the host's own, or the replacement for a lost
  // one.
  Module["initWebGPU"] = requestWebGPUDevice;

  let nextCanvasKey = 0;
  const makeWebGPURenderer = Module["makeWebGPURenderer"];
  // Takes the WebGL2 build's arguments. There is no offscreen renderer here,
  // so the second is ignored; options.inkbleed opts in to inkbleed.
  Module["makeRenderer"] = function (canvas, useOffscreenRenderer, options) {
    const device = Module["preinitializedWebGPUDevice"];
    if (!device) {
      // The device was lost and its replacement has not arrived.
      requestWebGPUDevice().catch(() => {});
      throw new Error(
        "Rive: no WebGPU device is ready (the last one was lost). Await initWebGPU() before making a renderer."
      );
    }
    if (device !== moduleWebGPUDevice) {
      moduleWebGPUDevice = device;
      Module["_riveWebGPUSetDevice"](
        WebGPU.importJsDevice(device),
        riveViewportMustFit(device)
      );
    }
    // The module asks Emscripten for its canvas by name. Registering the
    // object under a name of our own, just for the lookup, also reaches the
    // canvases a selector cannot: an OffscreenCanvas, one in a shadow root,
    // one not in the document. The surface keeps the canvas's context, so the
    // name is not needed afterwards.
    const key = "!rive-webgpu-canvas-" + ++nextCanvasKey;
    const bgra = riveCanvasPrefersBGRA();
    const onCanvasSizeLimited = options && options["onCanvasSizeLimited"];
    riveFitCanvas(canvas, onCanvasSizeLimited);
    let renderer;
    specialHTMLTargets[key] = canvas;
    try {
      renderer = makeWebGPURenderer(key, canvas.width, canvas.height, bgra);
    } finally {
      delete specialHTMLTargets[key];
    }
    if (!renderer) {
      return null;
    }
    if (options && options["inkbleed"]) {
      renderer["setInkbleed"](true);
    }
    renderer._canvas = canvas;
    // For a WebXR session: the device its layer is made on.
    renderer["xrDevice"] = function () {
      return device;
    };
    renderer._onCanvasSizeLimited = onCanvasSizeLimited;
    renderer._width = canvas.width;
    renderer._height = canvas.height;
    return renderer;
  };

  const _animationCallbackHandler = new AnimationCallbackHandler();
  Module["requestAnimationFrame"] =
    _animationCallbackHandler.requestAnimationFrame.bind(
      _animationCallbackHandler
    );
  Module["cancelAnimationFrame"] =
    _animationCallbackHandler.cancelAnimationFrame.bind(
      _animationCallbackHandler
    );
  Module["enableFPSCounter"] = _animationCallbackHandler.enableFPSCounter.bind(
    _animationCallbackHandler
  );
  // Nothing is batched across renderers, so ending a frame only services
  // the script heaps (frameEnd in shared.js).
  const endFrame = frameEnd(function () {});
  _animationCallbackHandler.onAfterCallbacks = endFrame;
  Module["resolveAnimationFrame"] = endFrame;

  let load = Module["load"];
  // Same contract as the WebGL2 build: the session fixes the file's mode, and
  // deferDecoding decodes parts of the file the first time they're used.
  Module["load"] = function (
    bytes,
    fileAssetLoader,
    enableRiveAssetCDN = true,
    session = null,
    deferDecoding = false,
    cloudEndpoint = 0,
    ffiGrants = 0
  ) {
    const loader = new Module["FallbackFileAssetLoader"]();
    if (fileAssetLoader !== undefined) {
      loader.addLoader(fileAssetLoader);
    }
    if (enableRiveAssetCDN) {
      const cdnLoader = new Module["CDNFileAssetLoader"](session);
      loader.addLoader(cdnLoader);
    }

    return Module["startFileScripts"](
      load(
        bytes,
        loader,
        session ?? null,
        !!deferDecoding,
        cloudEndpoint >>> 0,
        ffiGrants >>> 0
      )
    );
  };

  const cppClear = Module["WebGPURenderer"]["prototype"]["clear"];
  Module["WebGPURenderer"]["prototype"]["clear"] = function () {
    riveSyncRendererSize(this);
    cppClear.call(this);
  };

  // Completes at once with the image, which draws once the browser has
  // decoded it. onDecoded, if given, later hears whether the bytes were an
  // image.
  Module["decodeImage"] = function (
    bytes,
    onComplete,
    session = null,
    onDecoded = null
  ) {
    let image = Module["decodeWebGPUImage"](bytes, session ?? null);
    if (onDecoded) {
      watchImageDecode(image["imageID"](), onDecoded);
    }
    onComplete(image);
  };

  let align = Module["Renderer"]["prototype"]["align"];
  Module["Renderer"]["prototype"]["align"] = function (
    fit,
    alignment,
    frame,
    content,
    scaleFactor = 1.0
  ) {
    align.call(this, fit, alignment, frame, content, scaleFactor);
  };
};
