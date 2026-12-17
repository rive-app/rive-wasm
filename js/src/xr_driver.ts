import * as rc from "./rive_advanced.mjs";
import { XRMode, XRPanelPointer, XRUnavailableError } from "./xr";

// WebXR is not in every TypeScript DOM library this package builds against.
type XR = any;

const kViewFloats = 12;
const kInputFloats = 24;
// A hand's joints as the runtime wants them: 26, each a position, an
// orientation and a radius. WebXR has the 25 after the palm, in this order.
const kJoints = 26;
const kJointFloats = 8;
const kWebJoints = [
  "wrist",
  "thumb-metacarpal",
  "thumb-phalanx-proximal",
  "thumb-phalanx-distal",
  "thumb-tip",
  ...["index", "middle", "ring", "pinky"].flatMap((finger) => [
    `${finger}-finger-metacarpal`,
    `${finger}-finger-phalanx-proximal`,
    `${finger}-finger-phalanx-intermediate`,
    `${finger}-finger-phalanx-distal`,
    `${finger}-finger-tip`,
  ]),
];
const kMiddleMetacarpal = 11;
const kMiddleProximal = 12;

// Draws each view's image into the texture a WebXR session on WebGPU hands
// over for it, whatever that texture's format or layout.
class XRGPUViews {
  private pipeline: XR;
  private sampler: XR;
  private shown = new WeakMap<object, XR>();

  constructor(
    private device: XR,
    readonly binding: XR,
    format: string,
  ) {
    const module = device.createShaderModule({
      code: `
struct Corner { @builtin(position) position: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) i: u32) -> Corner {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return Corner(vec4f(p * 2.0 - 1.0, 0.0, 1.0), vec2f(p.x, 1.0 - p.y));
}
@group(0) @binding(0) var image: texture_2d<f32>;
@group(0) @binding(1) var nearest: sampler;
@fragment fn fs(corner: Corner) -> @location(0) vec4f {
  return textureSample(image, nearest, corner.uv);
}`,
    });
    this.pipeline = device.createRenderPipeline({
      layout: "auto",
      vertex: { module, entryPoint: "vs" },
      fragment: { module, entryPoint: "fs", targets: [{ format }] },
    });
    this.sampler = device.createSampler();
  }

  show(subImages: XR[], eye: (slot: number) => XR): void {
    const encoder = this.device.createCommandEncoder();
    // Views may share a texture, which only the first to reach it clears.
    const reached: [XR, number][] = [];
    for (let i = 0; i < subImages.length; i++) {
      const image = eye(i);
      if (!image) {
        continue;
      }
      let bindGroup = this.shown.get(image);
      if (!bindGroup) {
        bindGroup = this.device.createBindGroup({
          layout: this.pipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: image.createView() },
            { binding: 1, resource: this.sampler },
          ],
        });
        this.shown.set(image, bindGroup);
      }
      const sub = subImages[i];
      const descriptor = sub.getViewDescriptor?.() ?? {};
      const layer = descriptor.baseArrayLayer ?? 0;
      const first = !reached.some(([texture, at]) => texture === sub.colorTexture && at === layer);
      reached.push([sub.colorTexture, layer]);
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: sub.colorTexture.createView(descriptor),
            loadOp: first ? "clear" : "load",
            clearValue: [0, 0, 0, 0],
            storeOp: "store",
          },
        ],
      });
      const viewport = sub.viewport;
      pass.setViewport(viewport.x, viewport.y, viewport.width, viewport.height, 0, 1);
      pass.setPipeline(this.pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(3);
      pass.end();
    }
    this.device.queue.submit([encoder.finish()]);
  }
}

// A gap between frames, in milliseconds, past which time did not run.
const kLongestFrame = 1000;

// A phone or tablet, where showing the room means its camera on its screen.
// A guess from the browser's name, since WebXR does not say before a session.
function handheld(): boolean {
  const agent = navigator.userAgent;
  if (/OculusBrowser|PicoBrowser|Wolvic/.test(agent)) {
    return false;
  }
  return (navigator as any).userAgentData?.mobile ?? /Mobi|Android|iPhone|iPad/.test(agent);
}

/**
 * The mode a session for `session`'s file would ask for, null where the
 * browser has none. The page's `asked` comes first, then what the file's
 * scripts asked. With neither a headset shows the room where it can and a
 * handheld stays in VR, so its camera never starts unasked.
 */
export async function xrModeFor(
  session: rc.DeferredSession,
  asked?: XRMode,
): Promise<XRMode | null> {
  const xr: XR = (navigator as any).xr;
  if (!xr) {
    return null;
  }
  const has = (mode: string) => xr.isSessionSupported(mode).catch(() => false);
  const prefers = session.xrPreferredBlendMode!();
  const room = asked ? asked === "room" : prefers >= 0 ? prefers !== 0 : !handheld();
  if (room && (await has("immersive-ar"))) {
    return "room";
  }
  return (await has("immersive-vr")) ? "vr" : null;
}

/**
 * Runs one WebXR session for a Rive instance: asks the browser for it, and at
 * the top of every frame tells the runtime where the wearer's eyes and hands
 * are and where the frame's views go.
 */
export class XRDriver {
  private xrSession: XR = null;
  private layer: XR = null;
  // Set while the session draws with WebGPU.
  private gpu: XRGPUViews | null = null;
  private subImages: XR[] = [];
  private space: XR = null;
  private spaceIsFloor = true;
  private near = 0;
  private far = 0;
  private visibility = "";
  private missed = false;
  private lastFrame = 0;
  // Sources pressed by an event of their own, for those with no buttons.
  private selecting = new Set<XR>();
  private viewFloats = new Float32Array(0);
  private inputFloats = new Float32Array(0);
  // The frame rate last asked of the session, so it is asked once.
  private askedRate = 0;
  // The sources a frame listed, in the order scripts index them.
  private listed: XR[] = [];
  private jointFloats = new Float32Array(0);
  private viewports = new Int32Array(0);

  constructor(
    private canvas: HTMLCanvasElement | OffscreenCanvas,
    private renderer: rc.Renderer,
    private session: rc.DeferredSession,
    // Where the hand that last pressed points on the panel, null when it
    // points elsewhere. Called before the frame draws.
    private onPoint: (pointer: XRPanelPointer | null) => void,
    // `changed` is true when the session starts or its visibility changes.
    // `resumed` is true on the first frame after some went missing.
    private onFrame: (time: number, changed: boolean, resumed: boolean) => void,
    private onEnd: () => void,
  ) {}

  get active(): boolean {
    return this.xrSession !== null;
  }

  /** Must be called from a user gesture. */
  async enter(asked?: XRMode): Promise<void> {
    const xr: XR = (navigator as any).xr;
    const device: XR = (this.renderer as any).xrDevice?.();
    const gl: XR = device ? null : (this.renderer as any).xrContext?.();
    const Binding: XR = (globalThis as any).XRGPUBinding;
    if (!xr || (!gl && !(device && Binding))) {
      throw new XRUnavailableError("WebXR is not available on this page.");
    }
    const chosen = await xrModeFor(this.session, asked);
    if (chosen === null) {
      throw new XRUnavailableError("This browser or device has no immersive WebXR session.");
    }
    const mode = chosen === "room" ? "immersive-ar" : "immersive-vr";
    const init = {
      optionalFeatures: ["local-floor", "hand-tracking"],
      ...(device ? { requiredFeatures: ["webgpu"] } : {}),
    };
    // A browser may not have the room, or show it with WebGL only.
    const xrSession = await xr
      .requestSession(mode, init)
      .catch((error: XR) =>
        mode === "immersive-ar" && error?.name === "NotSupportedError"
          ? xr.requestSession("immersive-vr", init)
          : Promise.reject(error),
      )
      .catch((error: XR) => {
        throw new XRUnavailableError(
          `Rive: the browser refused the WebXR session: ${error?.message ?? error}`,
          error,
        );
      });
    try {
      this.near = this.session.xrNear!();
      this.far = this.session.xrFar!();
      const clip = { depthNear: this.near, depthFar: finiteFar(this.far) };
      if (device) {
        let binding: XR;
        try {
          binding = new Binding(xrSession, device);
        } catch {
          throw new XRUnavailableError(
            "Rive: the WebGPU device cannot show a WebXR session. Make the page's first Rive instance with `xr: true`, or call RuntimeLoader.setXRCompatible(true) before any loads.",
          );
        }
        const format = binding.getPreferredColorFormat();
        this.layer = binding.createProjectionLayer({ colorFormat: format });
        this.gpu = new XRGPUViews(device, binding, format);
        xrSession.updateRenderState({ layers: [this.layer], ...clip });
      } else {
        await gl.makeXRCompatible();
        // Our views are copied in, which a multisampled framebuffer refuses.
        this.layer = new (globalThis as any).XRWebGLLayer(xrSession, gl, {
          antialias: false,
          // Nothing of ours writes its depth.
          depth: false,
          alpha: true,
        });
        xrSession.updateRenderState({ baseLayer: this.layer, ...clip });
      }
      this.spaceIsFloor = this.session.xrPreferredSpace!() !== 1;
      if (this.spaceIsFloor) {
        try {
          this.space = await xrSession.requestReferenceSpace("local-floor");
        } catch {
          this.spaceIsFloor = false;
        }
      }
      if (!this.spaceIsFloor) {
        this.space = await xrSession.requestReferenceSpace("local");
      }
    } catch (error) {
      this.layer = this.gpu = null;
      xrSession.end().catch(() => {});
      throw error;
    }
    this.xrSession = xrSession;
    this.visibility = "";
    this.missed = false;
    this.askedRate = 0;
    this.selecting.clear();
    xrSession.addEventListener("end", this.ended);
    xrSession.addEventListener("selectstart", (event: XR) =>
      this.selecting.add(event.inputSource),
    );
    xrSession.addEventListener("selectend", (event: XR) =>
      this.selecting.delete(event.inputSource),
    );
    xrSession.requestAnimationFrame(this.frame);
  }

  // Over at once, not when the browser says so, so a new one can be asked for.
  exit(): void {
    const xrSession = this.xrSession;
    this.ended();
    xrSession?.end().catch(() => {});
  }

  /**
   * Ends the session at once and calls back no more. `alive` says the
   * renderer and the file's session still exist, and so are told of the end.
   */
  stop(alive: boolean): void {
    const xrSession = this.xrSession;
    if (alive) {
      this.release();
    }
    this.xrSession = null;
    this.layer = this.gpu = null;
    xrSession?.end().catch(() => {});
  }

  private release(): void {
    if (this.xrSession !== null) {
      this.session.endXR!();
      (this.renderer as any).setXRLayer?.(null, this.viewports.subarray(0, 0));
    }
  }

  // False when the source is no hand or any of its joints is not tracked.
  private writeJoints(frame: XR, hand: XR, input: number): boolean {
    if (!hand || !frame.getJointPose) {
      return false;
    }
    const out = this.jointFloats.subarray(input * kJoints * kJointFloats);
    for (let i = 0; i < kWebJoints.length; i++) {
      const space = hand.get(kWebJoints[i]);
      const pose = space ? frame.getJointPose(space, this.space) : null;
      if (!pose) {
        return false;
      }
      const at = (i + 1) * kJointFloats;
      writePose(out, at, pose.transform);
      out[at + 7] = pose.radius ?? 0;
    }
    writePalm(out);
    return true;
  }

  private ended = () => {
    if (this.xrSession === null) {
      return;
    }
    this.release();
    this.xrSession = null;
    this.layer = this.gpu = null;
    this.onEnd();
  };

  private frame = (time: number, frame: XR) => {
    const xrSession = this.xrSession;
    if (xrSession === null) {
      return;
    }
    xrSession.requestAnimationFrame(this.frame);
    const pose = frame.getViewerPose(this.space);
    if (!pose) {
      this.missed = true;
      return;
    }
    const views: XR[] = pose.views;
    // A headset that slept may have no image to hand over for a while.
    try {
      for (let i = 0; this.gpu && i < views.length; i++) {
        this.subImages[i] = this.gpu.binding.getViewSubImage(this.layer, views[i]);
      }
    } catch {
      this.missed = true;
      return;
    }
    if (this.viewFloats.length !== views.length * kViewFloats) {
      this.viewFloats = new Float32Array(views.length * kViewFloats);
      this.viewports = new Int32Array(views.length * 4);
    }
    let width = 0;
    let height = 0;
    for (let i = 0; i < views.length; i++) {
      const view = views[i];
      const sub = this.gpu ? this.subImages[i] : null;
      const viewport = sub ? sub.viewport : this.layer.getViewport(view);
      this.viewports.set([viewport.x, viewport.y, viewport.width, viewport.height], i * 4);
      width = viewport.width;
      height = viewport.height;
      const out = this.viewFloats.subarray(i * kViewFloats);
      out[0] = view.eye === "left" ? 1 : view.eye === "right" ? 2 : 0;
      writePose(out, 1, view.transform);
      // The browser hands over a matrix, which may be off center.
      const m = view.projectionMatrix;
      out[8] = Math.atan((m[8] - 1) / m[0]);
      out[9] = Math.atan((m[8] + 1) / m[0]);
      out[10] = Math.atan((m[9] + 1) / m[5]);
      out[11] = Math.atan((m[9] - 1) / m[5]);
    }

    // The display's rate, and a move to the one scripts asked for.
    const rates: number[] = Array.from(xrSession.supportedFrameRates ?? []);
    const wanted = this.session.xrRefreshRates?.(xrSession.frameRate ?? 0, rates) ?? 0;
    if (wanted !== this.askedRate) {
      this.askedRate = wanted;
      if (wanted > 0) {
        // A refusal is asked again on the next frame.
        xrSession.updateTargetFrameRate?.(wanted)?.catch?.(() => (this.askedRate = 0));
      }
    }
    // What scripts asked to shake last frame, by the index they knew it by.
    const shakes: number[] = this.session.xrTakeVibrations?.() ?? [];
    for (let i = 0; i + 3 < shakes.length; i += 4) {
      const motor = this.listed[shakes[i]]?.gamepad?.hapticActuators?.[0];
      motor?.pulse?.(shakes[i + 1], shakes[i + 2] * 1000);
    }
    const sources: XR[] = Array.from(xrSession.inputSources ?? []);
    if (this.inputFloats.length !== sources.length * kInputFloats) {
      this.inputFloats = new Float32Array(sources.length * kInputFloats);
      this.jointFloats = new Float32Array(sources.length * kJoints * kJointFloats);
    }
    this.inputFloats.fill(0);
    // A source with no pose and no joints is not listed, as on other hosts.
    let inputs = 0;
    for (const source of sources) {
      const out = this.inputFloats.subarray(inputs * kInputFloats);
      const aim = source.targetRaySpace ? frame.getPose(source.targetRaySpace, this.space) : null;
      const grip = source.gripSpace ? frame.getPose(source.gripSpace, this.space) : null;
      const joints = this.writeJoints(frame, source.hand, inputs);
      if (!aim && !grip && !joints) {
        continue;
      }
      out[0] = source.handedness === "left" ? 1 : source.handedness === "right" ? 2 : 0;
      out[1] = source.hand
        ? 1
        : source.targetRayMode === "tracked-pointer"
          ? 2
          : source.targetRayMode === "gaze"
            ? 3
            : source.targetRayMode === "screen"
              ? 4
              : 0;
      out[2] = aim ? 1 : 0;
      out[3] = grip ? 1 : 0;
      out[10] = out[17] = 1;
      if (aim) {
        writePose(out, 4, aim.transform);
      }
      if (grip) {
        writePose(out, 11, grip.transform);
      }
      const buttons = source.gamepad?.buttons;
      out[18] = Math.max(buttons?.[0]?.value ?? 0, this.selecting.has(source) ? 1 : 0);
      out[19] = buttons?.[1]?.value ?? 0;
      out[20] = joints ? 1 : 0;
      // The xr-standard gamepad: axes 2 and 3 are the thumbstick, pulled
      // back positive, and buttons 3 to 5 its click and the face buttons.
      const axes = source.gamepad?.axes;
      out[21] = axes?.[2] ?? 0;
      out[22] = -(axes?.[3] ?? 0);
      out[23] =
        (buttons?.[3]?.pressed ? 1 : 0) |
        (buttons?.[4]?.pressed ? 2 : 0) |
        (buttons?.[5]?.pressed ? 4 : 0);
      this.listed[inputs] = source;
      inputs++;
    }
    this.listed.length = inputs;

    const state =
      xrSession.visibilityState === "visible"
        ? 3
        : xrSession.visibilityState === "visible-blurred"
          ? 2
          : 1;
    const blend =
      xrSession.environmentBlendMode === "additive"
        ? 1
        : xrSession.environmentBlendMode === "alpha-blend"
          ? 2
          : 0;
    this.session.latchXR!(
      state,
      blend,
      this.spaceIsFloor ? 0 : 1,
      // When the frame will be seen, where the browser says.
      (frame.predictedDisplayTime ?? time) / 1000,
      width,
      height,
      this.near,
      this.far,
      this.canvas.width / Math.max(1, this.canvas.height),
      this.viewFloats,
      this.inputFloats.subarray(0, inputs * kInputFloats),
      this.jointFloats.subarray(0, inputs * kJoints * kJointFloats),
    );
    this.subImages.length = views.length;
    if (!this.gpu) {
      (this.renderer as any).setXRLayer(this.layer.framebuffer, this.viewports);
    }

    const point = this.session.xrPanelPointer!();
    const pointer = point ? { x: point[0], y: point[1], pressed: point[2] !== 0 } : null;
    this.onPoint(pointer);

    const changed = xrSession.visibilityState !== this.visibility;
    this.visibility = xrSession.visibilityState;
    // A hidden session may send no frames at all, so a long gap counts too.
    const resumed = this.missed || time - this.lastFrame > kLongestFrame;
    this.missed = false;
    this.lastFrame = time;
    this.onFrame(time, changed, resumed);
    // The draw may have ended the session or cleaned the instance up.
    if (this.xrSession !== xrSession) {
      return;
    }
    this.gpu?.show(this.subImages, (slot) => (this.renderer as any).xrEyeTexture(slot));

    // Clip planes a script set reach the browser for the next frame.
    const near = this.session.xrNear!();
    const far = this.session.xrFar!();
    if (near !== this.near || far !== this.far) {
      this.near = near;
      this.far = far;
      xrSession.updateRenderState({ depthNear: near, depthFar: finiteFar(far) });
    }
  };
}

// The palm, which WebXR leaves out: the middle of the middle finger's
// metacarpal bone, turned as that bone is.
function writePalm(joints: Float32Array): void {
  const from = kMiddleMetacarpal * kJointFloats;
  const to = kMiddleProximal * kJointFloats;
  joints.copyWithin(0, from, from + kJointFloats);
  for (let axis = 0; axis < 3; axis++) {
    joints[axis] = (joints[from + axis] + joints[to + axis]) / 2;
  }
}

// A script may ask for no far plane, which a browser's own depth range
// cannot say. Our projection still has none.
function finiteFar(far: number): number {
  return Number.isFinite(far) ? far : 1e6;
}

function writePose(out: Float32Array, at: number, transform: XR): void {
  const p = transform.position;
  const q = transform.orientation;
  out[at] = p.x;
  out[at + 1] = p.y;
  out[at + 2] = p.z;
  out[at + 3] = q.x;
  out[at + 4] = q.y;
  out[at + 5] = q.z;
  out[at + 6] = q.w;
}
