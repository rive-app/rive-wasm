// Threads build only, before replay_worker.js: how the replay worker draws
// with WebGPU. The worker requests a device of its own, since WebGPU objects
// belong to the thread that made them.
const riveReplayWorkerBackend = {
  // Unlike WebGL contexts, browsers do not cap a worker's WebGPU canvases.
  maxCanvases: Infinity,

  // The embind class the worker's canvases record through.
  rendererClass: "WebGPUWorkerRenderer",

  // The page waits for the caps the worker measures on its device, so
  // scripts can read them before any canvas arrives.
  awaitsCaps: true,

  // The size the worker's surface takes for a canvas sized width x height,
  // which the page reports as the canvas's size, as an unshared canvas's
  // surface resizes its canvas. The worker's device has the page's limits.
  fitSize: function (width, height) {
    return riveFitCanvasSize(width, height, riveTextureLimit());
  },

  // Whether the browser draws WebGPU on an OffscreenCanvas, which the page
  // probes for the worker.
  canDraw: function () {
    try {
      return !!new OffscreenCanvas(1, 1).getContext("webgpu");
    } catch (e) {
      return false;
    }
  },

  // Runs once on the replay worker. canvases maps each surface to its
  // transferred canvas.
  listen: function (canvases) {
    let device = null;
    // Settles with the device, or null when there is none. A failed request
    // is forgotten, so the next canvas asks again.
    let pendingDevice = null;
    // Surfaces whose device was lost, rebuilt once a request succeeds.
    const lostSurfaces = new Set();

    // Asks with the page's policy (webgpu_renderer.js), and hands the device
    // to the module, which draws every canvas here with it.
    function requestDevice() {
      const gpu = navigator["gpu"];
      pendingDevice = (
        gpu
          ? requestRiveWebGPUDevice(gpu)
          : Promise.reject(new Error("WebGPU is not available in this worker"))
      ).then(
        (requested) => {
          device = requested;
          Module["_riveWebGPUSetDevice"](
            WebGPU.importJsDevice(requested),
            riveViewportMustFit(requested),
          );
          requested["lost"].then((info) => deviceLost(requested, info));
          for (const surface of lostSurfaces) {
            if (canvases.has(surface)) {
              Module["_riveReplayWorkerContextRestored"](surface);
            }
          }
          lostSurfaces.clear();
          return requested;
        },
        (error) => {
          console.error("Rive: the replay worker has no WebGPU device.", error);
          device = null;
          pendingDevice = null;
          Module["_riveWebGPUSetDevice"](0, 0);
          return null;
        },
      );
      return pendingDevice;
    }

    // Everything the canvases held went with the device, so they rebuild on
    // a new one and the page records it all again.
    function deviceLost(lost, info) {
      if (lost !== device) {
        return;
      }
      console.error("Rive: WebGPU device lost: " + info["message"]);
      Module["_riveWebGPUDeviceLost"](info["reason"] === "destroyed");
      for (const surface of canvases.keys()) {
        Module["_riveReplayWorkerContextLost"](surface);
        lostSurfaces.add(surface);
      }
      requestDevice();
    }

    function attach(message) {
      const canvas = message["canvas"];
      const surface = message["surface"];
      canvases.set(surface, canvas);
      (pendingDevice || requestDevice()).then((current) => {
        // The module finds the canvas by this name only while it makes the
        // surface. A canvas the page let go of first is retired there.
        specialHTMLTargets["!rive-webgpu-replay-canvas"] = canvas;
        try {
          Module["_riveReplayWorkerAttach"](
            surface,
            message["width"],
            message["height"],
            message["inkbleed"],
            !!current && riveCanvasPrefersBGRA(),
          );
        } finally {
          delete specialHTMLTargets["!rive-webgpu-replay-canvas"];
        }
      });
    }

    // Measures the caps scripts read on the device the canvases will use.
    function probeCaps() {
      (pendingDevice || requestDevice()).then(() => {
        Module["_riveReplayWorkerProbeCaps"]();
      });
    }

    return { attach: attach, probeCaps: probeCaps };
  },
};
