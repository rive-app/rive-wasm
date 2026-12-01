// Threads build only, before replay_worker.js: how the replay worker draws
// with WebGL2.
const riveReplayWorkerBackend = {
  // Chromium and WebKit keep at most 4 WebGL contexts alive on a worker, and
  // no API reports it; past that they lose the oldest, so further canvases
  // replay on the page.
  maxCanvases: 4,

  // The browser shrinks a drawing buffer it can't allocate by itself, and the
  // canvas keeps the size it was given.
  fitSize: function (width, height) {
    return [width, height];
  },

  // The embind class the worker's canvases record through.
  rendererClass: "WebGL2WorkerRenderer",

  // Scripts read the worker's caps before any canvas reaches it, so the page
  // waits for a probe context to measure them.
  awaitsCaps: true,

  // Whether the browser draws WebGL2 on an OffscreenCanvas, which the page
  // probes for the worker.
  canDraw: function () {
    try {
      const gl = new OffscreenCanvas(1, 1).getContext("webgl2");
      const loseContext = gl && gl.getExtension("WEBGL_lose_context");
      loseContext && loseContext.loseContext();
      return !!gl;
    } catch (e) {
      return false;
    }
  },

  // Runs once on the replay worker. canvases maps each surface to its
  // transferred canvas.
  listen: function (canvases) {
    let enableMSAA = null;

    // Mirrors the page's probe, which the worker can no longer ask.
    function canvasAntialiasPreferred() {
      if (enableMSAA === null) {
        const gl = new OffscreenCanvas(1, 1).getContext(
          "webgl2",
          riveContextAttributes(true, false),
        );
        enableMSAA = !!gl && riveCanvasAntialiasPreferred(gl);
        const loseContext = gl && gl.getExtension("WEBGL_lose_context");
        loseContext && loseContext.loseContext();
      }
      return enableMSAA;
    }

    function attach(message) {
      const canvas = message["canvas"];
      const surface = message["surface"];
      const width = message["width"];
      const height = message["height"];
      const inkbleed = message["inkbleed"];
      canvases.set(surface, canvas);
      canvas.addEventListener("webglcontextlost", (event) => {
        // Lets the browser restore it.
        event.preventDefault();
        // A retired surface's address may belong to a newer one.
        canvases.get(surface) === canvas &&
          Module["_riveReplayWorkerContextLost"](surface);
      });
      canvas.addEventListener("webglcontextrestored", () => {
        canvases.get(surface) === canvas &&
          Module["_riveReplayWorkerContextRestored"](surface);
      });
      canvas.width = width;
      canvas.height = height;
      const attributes = riveContextAttributes(
        canvasAntialiasPreferred(),
        inkbleed,
      );
      const gl = canvas.getContext("webgl2", attributes);
      const handle = gl ? GL.registerContext(gl, attributes) : 0;
      if (handle) {
        GL.makeContextCurrent(handle);
      }
      Module["_riveReplayWorkerAttach"](
        surface,
        handle,
        width,
        height,
        inkbleed,
      );
    }

    // A context of our own, with the attributes a canvas would get, measures
    // the caps scripts read before any canvas arrives.
    // The antialias probe's context is reused when the canvases will match it,
    // since WebKit holds a lost context against the worker's limit until GC.
    function probeCaps() {
      let gl = null;
      let handle = 0;
      try {
        const antialiased = riveContextAttributes(true, false);
        gl = new OffscreenCanvas(1, 1).getContext("webgl2", antialiased);
        if (enableMSAA === null) {
          enableMSAA = !!gl && riveCanvasAntialiasPreferred(gl);
        }
        let attributes = antialiased;
        if (!enableMSAA) {
          const loseContext = gl && gl.getExtension("WEBGL_lose_context");
          loseContext && loseContext.loseContext();
          attributes = riveContextAttributes(false, false);
          gl = new OffscreenCanvas(1, 1).getContext("webgl2", attributes);
        }
        handle = gl ? GL.registerContext(gl, attributes) : 0;
      } catch (e) {
        handle = 0;
      }
      Module["_riveReplayWorkerProbeCaps"](handle);
      // Unregistering leaves the context alive until GC.
      const loseContext = gl && gl.getExtension("WEBGL_lose_context");
      loseContext && loseContext.loseContext();
    }

    return { attach: attach, probeCaps: probeCaps };
  },
};
