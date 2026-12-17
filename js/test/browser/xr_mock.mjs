// A stand in for the browser's WebXR, for a page's init script: nothing
// outside the function reaches it.

// Replaces navigator.xr with a session of two eyes 64 mm apart looking down -Z. `shift` moves
// each view's field of view sideways. `refuseRoom` turns down a session showing the room.
export const mockWebXR = ({ size, shift = 0, refuseRoom = false }) => {
  const layers = [];
  // `pressed` is the controller whose trigger is pulled, -1 for neither.
  window.mockXR = { layers, modes: [], features: [], adapters: [], frames: 0, pressed: -1 };
  // What each WebGPU adapter was asked to be.
  if (navigator.gpu) {
    const request = navigator.gpu.requestAdapter.bind(navigator.gpu);
    navigator.gpu.requestAdapter = (options) => {
      window.mockXR.adapters.push(!!options?.xrCompatible);
      return request(options);
    };
  }
  WebGL2RenderingContext.prototype.makeXRCompatible = async () => {};
  window.XRWebGLLayer = class {
    constructor(session, gl) {
      this.gl = gl;
      // Multisampled, as the Quest browser's is even when asked not to be:
      // such a framebuffer refuses a copy that turns the image over.
      this.framebuffer = gl.createFramebuffer();
      const samples = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, samples);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, gl.RGBA8, size * 2, size);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.framebuffer);
      gl.framebufferRenderbuffer(
        gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, samples);
      // What the test reads: the framebuffer's samples resolved.
      this.resolved = gl.createFramebuffer();
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, size * 2, size);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.resolved);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, null);
      gl.bindRenderbuffer(gl.RENDERBUFFER, null);
      layers.push(this);
    }
    getViewport(view) {
      return { x: view.eye === "left" ? 0 : size, y: 0, width: size, height: size };
    }
  };
  // On WebGPU each view is a layer of one texture, in a format that is not
  // the one our own images have.
  window.XRGPUBinding = class {
    constructor(session, device) {
      this.device = device;
      window.mockXR.gpu = this;
    }
    getPreferredColorFormat() {
      return "bgra8unorm";
    }
    createProjectionLayer({ colorFormat }) {
      this.texture = this.device.createTexture({
        size: [size, size, 2],
        format: colorFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
      });
      return {};
    }
    getViewSubImage(layer, view) {
      return {
        colorTexture: this.texture,
        viewport: { x: 0, y: 0, width: size, height: size },
        getViewDescriptor: () => ({
          dimension: "2d",
          baseArrayLayer: view.eye === "left" ? 0 : 1,
          arrayLayerCount: 1,
        }),
      };
    }
  };
  const view = (eye, x) => ({
    eye,
    transform: {
      position: { x, y: 1.6, z: 0 },
      orientation: { x: 0, y: 0, z: 0, w: 1 },
    },
    projectionMatrix: [1, 0, 0, 0, 0, 1, 0, 0, shift, 0, -1, -1, 0, 0, -0.2, 0],
  });
  const frame = {
    getViewerPose: () => ({ views: [view("left", -0.032), view("right", 0.032)] }),
    // Each controller aims straight ahead from where it is held.
    getPose: (space) => ({
      transform: {
        position: { x: space.x, y: 1.6, z: 0 },
        orientation: { x: 0, y: 0, z: 0, w: 1 },
      },
    }),
  };
  // One between the eyes, aimed at the panel's middle, and one 30 cm to the
  // right of it.
  const controller = (index, handedness, x) => ({
    handedness,
    targetRayMode: "tracked-pointer",
    targetRaySpace: { x },
    gamepad: {
      buttons: [
        { get value() { return window.mockXR.pressed === index ? 1 : 0; } },
        { value: 0 },
      ],
    },
  });
  const controllers = [controller(0, "left", 0), controller(1, "right", 0.3)];
  // The second is a hand: each of WebXR's 25 joints sits its number of
  // centimeters along X, with a radius of as many millimeters.
  const joint = (index) => ({ joint: index });
  controllers[1].hand = new Map(
    [
      "wrist",
      ...["metacarpal", "phalanx-proximal", "phalanx-distal", "tip"].map(
        (bone) => `thumb-${bone}`,
      ),
      ...["index", "middle", "ring", "pinky"].flatMap((finger) =>
        ["metacarpal", "phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"].map(
          (bone) => `${finger}-finger-${bone}`,
        ),
      ),
    ].map((name, index) => [name, joint(index)]),
  );
  frame.getJointPose = (space) => ({
    transform: {
      position: { x: space.joint / 100, y: 1, z: 0 },
      orientation: { x: 0, y: 0, z: 0, w: 1 },
    },
    radius: space.joint / 1000,
  });
  const xr = {
    isSessionSupported: async () => true,
    requestSession: async (mode, init) => {
      window.mockXR.modes.push(mode);
      if (refuseRoom && mode === "immersive-ar") {
        throw new DOMException("refused", "NotSupportedError");
      }
      window.mockXR.features.push(...(init?.requiredFeatures ?? []));
      let ended = null;
      let running = true;
      return {
        visibilityState: "visible",
        environmentBlendMode: mode === "immersive-ar" ? "alpha-blend" : "opaque",
        inputSources: controllers,
        updateRenderState() {},
        requestReferenceSpace: async (type) => ({ type }),
        requestAnimationFrame(callback) {
          return requestAnimationFrame((time) => {
            if (running) {
              window.mockXR.frames++;
              callback(time, frame);
            }
          });
        },
        addEventListener(name, listener) {
          if (name === "end") ended = listener;
        },
        async end() {
          running = false;
          ended?.();
        },
      };
    },
  };
  // Chromium has a navigator.xr of its own, which cannot be assigned over.
  Object.defineProperty(Navigator.prototype, "xr", { get: () => xr });
};
