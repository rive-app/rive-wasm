import * as rc from "./rive_advanced.mjs";
import { Animation } from "./animation";
import { XRMode, XRPanelPointer, XRUnavailableError } from "./xr";
import { XRDriver, xrModeFor } from "./xr_driver";
import {
  RuntimeLoader,
  cloudOptions,
  type RuntimeCallback,
  type ScriptFetchOptions,
  type CloudOptions,
  type RiveFfiExtension,
  type RiveRuntimeExtensionGrant,
  type ThreadsRefusal,
} from "./runtimeLoader";
import {
  SemanticTreeModel,
  AccessibilityOverlay,
  SemanticMode,
  SemanticRole,
  type RiveSemanticsOptions,
  type SemanticActionType,
} from "./semantics";
import {
  registerTouchInteractions,
  KeyboardInteractions,
  FocusSessionState,
  GamepadInteractions,
  sanitizeUrl,
  BLANK_URL,
  ImageWrapper,
  AudioWrapper,
  FontWrapper,
  finalizationRegistry,
  CustomFileAssetLoaderWrapper,
  FileFinalizer,
  createFinalization,
  RiveFont as RiveFontClassUtil,
} from "./utils";
/**
 * Called for each asset as the file loads, so you can supply it yourself:
 * decode bytes with {@link decodeImage}, {@link decodeFont} or
 * {@link decodeAudio} and set them on the asset.
 *
 * Return `true` if you handle the asset, even if you load it later. Return
 * `false` to let the runtime load it: from the bytes embedded in the file,
 * or from Rive's CDN.
 */
export type AssetLoadCallback = (
  asset: rc.FileAsset,
  bytes: Uint8Array,
) => boolean;

class RiveError extends Error {
  public isHandledError = true;
}

export { RiveFontClassUtil as RiveFont };
export { XRUnavailableError };
export type { XRMode };
export type { FallbackFontFetchOptions } from "./utils";
export { SemanticMode };
export type { RiveSemanticsOptions };

// Note: Re-exporting a few types from rive_advanced.mjs to expose for high-level
// API usage without re-defining their type definition here. May want to revisit
// and see if we want to expose both types from rive.ts and rive_advanced.mjs in
// the future
export type {
  FileAsset,
  AudioAsset,
  FontAsset,
  ImageAsset,
} from "./rive_advanced.mjs";

/** A callback that takes no arguments and returns nothing. */
export type VoidCallback = () => void;

interface SetupRiveListenersOptions {
  isTouchScrollEnabled?: boolean;
}

/** An artboard's bounds. */
export type Bounds = rc.AABB;

// #regions helpers
const resolveErrorMessage = (error: any): string =>
  error && error.isHandledError
    ? error.message
    : "Problem loading file; may be corrupt!";

// #region layout

/** How the artboard is scaled to fit the canvas. */
export enum Fit {
  /** Scales to fill the canvas, keeping its aspect ratio. May crop. */
  Cover = "cover",
  /** Scales to fit inside the canvas, keeping its aspect ratio. */
  Contain = "contain",
  /** Stretches to fill the canvas, ignoring its aspect ratio. */
  Fill = "fill",
  /** Scales to the canvas's width, keeping its aspect ratio. */
  FitWidth = "fitWidth",
  /** Scales to the canvas's height, keeping its aspect ratio. */
  FitHeight = "fitHeight",
  /** Draws at its own size, without scaling. */
  None = "none",
  /** As {@link Fit.Contain}, but never scales up past its own size. */
  ScaleDown = "scaleDown",
  /**
   * Resizes the artboard to the canvas, so its layouts respond to the canvas
   * size instead of scaling. Use with
   * {@link Rive.resizeDrawingSurfaceToCanvas}, which sets the artboard's size.
   * See {@link Layout.layoutScaleFactor}.
   */
  Layout = "layout",
}

/**
 * Where the artboard sits in the canvas: which edges it hugs when it's
 * smaller, and which part stays visible when it's cropped. Has no effect with
 * {@link Fit.Fill}, which always fills the canvas.
 */
export enum Alignment {
  /** In the middle. */
  Center = "center",
  /** At the top left corner. */
  TopLeft = "topLeft",
  /** At the middle of the top edge. */
  TopCenter = "topCenter",
  /** At the top right corner. */
  TopRight = "topRight",
  /** At the middle of the left edge. */
  CenterLeft = "centerLeft",
  /** At the middle of the right edge. */
  CenterRight = "centerRight",
  /** At the bottom left corner. */
  BottomLeft = "bottomLeft",
  /** At the middle of the bottom edge. */
  BottomCenter = "bottomCenter",
  /** At the bottom right corner. */
  BottomRight = "bottomRight",
}

/** When the render loop draws a frame. */
export enum DrawOptimizationOptions {
  /** Draws every frame. */
  AlwaysDraw = "alwaysDraw",
  /**
   * Draws only frames where something changed, such as the artboard or the
   * canvas size. The default.
   */
  DrawOnChanged = "drawOnChanged",
}

/** Options for how Rive manages browser focus. */
export interface RiveFocusOptions {
  /**
   * When true, Rive may pull browser focus onto the canvas, its accessibility
   * overlay or its text-input proxy from elsewhere on the page when the state
   * machine focuses a node. When false, Rive only moves focus that's already
   * on the canvas or overlay.
   *
   * Nodes in the graphic still gain and lose focus by the state machine's own
   * focus rules either way. Off by default, to prevent unwanted focus
   * interruptions.
   *
   * @defaultValue false
   */
  allowFocusInterrupt: boolean;
}

/** Options for gamepad input. */
export interface RiveGamepadOptions {
  /**
   * When true, button and stick input only reaches the graphic while DOM
   * focus is on the canvas or its accessibility overlay. While focus is
   * elsewhere, controllers still report as connected, but their input is held
   * at rest. Useful when several gamepad-driven graphics share a page.
   *
   * @defaultValue false
   */
  requireFocus?: boolean;
}

/** Options for creating a {@link Layout}. */
export interface LayoutParameters {
  /**
   * How the artboard is scaled to the bounds.
   *
   * @defaultValue {@link Fit.Contain}
   */
  fit?: Fit;
  /**
   * Where the artboard sits in the bounds.
   *
   * @defaultValue {@link Alignment.Center}
   */
  alignment?: Alignment;
  /**
   * How much to scale the artboard's content with {@link Fit.Layout}. The
   * artboard is sized to the canvas divided by this, so `2` draws everything
   * twice as large. The device pixel ratio is applied on top, so leave it out
   * of this.
   *
   * @defaultValue 1
   */
  layoutScaleFactor?: number;
  /**
   * The left edge of the bounds to draw in, in canvas pixels.
   *
   * @defaultValue 0
   */
  minX?: number;
  /**
   * The top edge of the bounds to draw in, in canvas pixels.
   *
   * @defaultValue 0
   */
  minY?: number;
  /**
   * The right edge of the bounds to draw in, in canvas pixels. When it or
   * `maxY` is 0, the bounds are set to the whole canvas.
   *
   * @defaultValue 0
   */
  maxX?: number;
  /**
   * The bottom edge of the bounds to draw in, in canvas pixels. When it or
   * `maxX` is 0, the bounds are set to the whole canvas.
   *
   * @defaultValue 0
   */
  maxY?: number;
}

/**
 * How the artboard is fit and aligned in the canvas. Layouts are immutable:
 * to change one, set {@link Rive.layout} to a new one.
 *
 * @example
 * ```ts
 * rive.layout = new Layout({ fit: Fit.Cover, alignment: Alignment.TopLeft });
 * ```
 */
export class Layout {
  // Runtime fit and alignment are accessed every frame, so we cache their
  // values to save cycles
  private cachedRuntimeFit: rc.Fit;
  private cachedRuntimeAlignment: rc.Alignment;

  /** How the artboard is scaled to the bounds. */
  public readonly fit: Fit;
  /** Where the artboard sits in the bounds. */
  public readonly alignment: Alignment;
  /** How much to scale the artboard's content with {@link Fit.Layout}. */
  public readonly layoutScaleFactor: number;
  /** The left edge of the bounds, in canvas pixels. */
  public readonly minX: number;
  /** The top edge of the bounds, in canvas pixels. */
  public readonly minY: number;
  /** The right edge of the bounds, in canvas pixels. */
  public readonly maxX: number;
  /** The bottom edge of the bounds, in canvas pixels. */
  public readonly maxY: number;

  /**
   * Creates a layout.
   *
   * @param params - The options. Leave out for {@link Fit.Contain} and
   *   {@link Alignment.Center} over the whole canvas.
   */
  constructor(params?: LayoutParameters) {
    this.fit = params?.fit ?? Fit.Contain;
    this.alignment = params?.alignment ?? Alignment.Center;
    this.layoutScaleFactor = params?.layoutScaleFactor ?? 1;
    this.minX = params?.minX ?? 0;
    this.minY = params?.minY ?? 0;
    this.maxX = params?.maxX ?? 0;
    this.maxY = params?.maxY ?? 0;
  }

  /**
   * Creates a layout from options.
   *
   * @deprecated Use `new Layout(params)` instead.
   */
  static new({
    fit,
    alignment,
    minX,
    minY,
    maxX,
    maxY,
  }: LayoutParameters): Layout {
    warnOnce(
      DeprecationKeys.legacyConstructors,
      "This function is deprecated: please use `new Layout({})` instead",
    );
    return new Layout({ fit, alignment, minX, minY, maxX, maxY });
  }

  /** A copy of this layout with the given options replaced. */
  public copyWith({
    fit,
    alignment,
    layoutScaleFactor,
    minX,
    minY,
    maxX,
    maxY,
  }: LayoutParameters): Layout {
    return new Layout({
      fit: fit ?? this.fit,
      alignment: alignment ?? this.alignment,
      layoutScaleFactor: layoutScaleFactor ?? this.layoutScaleFactor,
      minX: minX ?? this.minX,
      minY: minY ?? this.minY,
      maxX: maxX ?? this.maxX,
      maxY: maxY ?? this.maxY,
    });
  }

  /** @internal The fit in the Wasm runtime's format. */
  public runtimeFit(rive: rc.RiveCanvas): rc.Fit {
    if (this.cachedRuntimeFit) return this.cachedRuntimeFit;

    let fit;
    if (this.fit === Fit.Cover) fit = rive.Fit.cover;
    else if (this.fit === Fit.Contain) fit = rive.Fit.contain;
    else if (this.fit === Fit.Fill) fit = rive.Fit.fill;
    else if (this.fit === Fit.FitWidth) fit = rive.Fit.fitWidth;
    else if (this.fit === Fit.FitHeight) fit = rive.Fit.fitHeight;
    else if (this.fit === Fit.ScaleDown) fit = rive.Fit.scaleDown;
    else if (this.fit === Fit.Layout) fit = rive.Fit.layout;
    else fit = rive.Fit.none;

    this.cachedRuntimeFit = fit;
    return fit;
  }

  /** @internal The alignment in the Wasm runtime's format. */
  public runtimeAlignment(rive: rc.RiveCanvas): rc.Alignment {
    if (this.cachedRuntimeAlignment) return this.cachedRuntimeAlignment;

    let alignment;
    if (this.alignment === Alignment.TopLeft)
      alignment = rive.Alignment.topLeft;
    else if (this.alignment === Alignment.TopCenter)
      alignment = rive.Alignment.topCenter;
    else if (this.alignment === Alignment.TopRight)
      alignment = rive.Alignment.topRight;
    else if (this.alignment === Alignment.CenterLeft)
      alignment = rive.Alignment.centerLeft;
    else if (this.alignment === Alignment.CenterRight)
      alignment = rive.Alignment.centerRight;
    else if (this.alignment === Alignment.BottomLeft)
      alignment = rive.Alignment.bottomLeft;
    else if (this.alignment === Alignment.BottomCenter)
      alignment = rive.Alignment.bottomCenter;
    else if (this.alignment === Alignment.BottomRight)
      alignment = rive.Alignment.bottomRight;
    else alignment = rive.Alignment.center;

    this.cachedRuntimeAlignment = alignment;
    return alignment;
  }
}

// #endregion

// #region runtime

export {
  RuntimeLoader,
  type RuntimeCallback,
  type ScriptFetchOptions,
  type CloudOptions,
  type RiveFfiExtension,
  type RiveRuntimeExtensionGrant,
  type ThreadsRefusal,
};

// A copy the caller cannot change after passing it.
function copyRuntimeExtensionGrants(
  grants: (string | RiveRuntimeExtensionGrant)[] | undefined,
): (string | RiveRuntimeExtensionGrant)[] | undefined {
  return grants?.map((grant) =>
    typeof grant === "string"
      ? grant
      : { name: grant?.name, config: grant?.config },
  );
}

// #endregion

// #region state machines

/**
 * The type of a {@link StateMachineInput}.
 *
 * @deprecated State machine inputs are deprecated and will be removed in a
 *   future major version. Use data binding instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
 */
export enum StateMachineInputType {
  /** A number input. */
  Number = 56,
  /** A trigger input. */
  Trigger = 58,
  /** A boolean input. */
  Boolean = 59,
}

/**
 * An input of a state machine.
 *
 * @deprecated State machine inputs are deprecated and will be removed in a
 *   future major version. Use data binding instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
 */
export class StateMachineInput {
  /** @internal Inputs come from {@link Rive.stateMachineInputs}. */
  constructor(
    public readonly type: StateMachineInputType,
    private runtimeInput: rc.SMIInput,
    private onChange?: () => void,
  ) {}

  /** The name of the input. */
  public get name(): string {
    return this.runtimeInput.name;
  }

  /**
   * The value of a number or boolean input. Setting it updates the state
   * machine.
   */
  public get value(): number | boolean {
    return this.runtimeInput.value;
  }

  public set value(value: number | boolean) {
    this.runtimeInput.value = value;
    this.onChange?.();
  }

  /** Fires a trigger input. Does nothing on number or boolean inputs. */
  public fire(): void {
    if (this.type === StateMachineInputType.Trigger) {
      this.runtimeInput.fire();
      this.onChange?.();
    }
  }

  /** Detaches the input from its state machine. Don't use it afterward. */
  public delete(): void {
    this.runtimeInput = null;
  }
}

/**
 * The type of a Rive Event.
 *
 * @deprecated Subscribing to Rive Events at runtime is deprecated and will be
 *   removed in a future major version. Use data binding instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
 */
export enum RiveEventType {
  /** A Rive Event with a name and custom properties. */
  General = 128,
  /** A Rive Event that asks to open a URL. */
  OpenUrl = 131,
}

/**
 * An artboard you can set on an artboard property with
 * {@link ViewModelInstanceArtboard.value}: a {@link BindableArtboard}, or a
 * deprecated {@link Artboard}.
 */
class BaseArtboard {
  /** @internal Whether this is a {@link BindableArtboard}. */
  public isBindableArtboard: boolean = false;
  /** @internal Artboards come from a {@link Rive} or {@link RiveFile}. */
  constructor(_isBindableArtboard: boolean) {
    this.isBindableArtboard = _isBindableArtboard;
  }
}

/**
 * An artboard of a file, for binding to an artboard property.
 *
 * @deprecated Use {@link BindableArtboard}, from
 *   {@link Rive.getBindableArtboard}, instead, for better stability and memory
 *   management.
 */
class Artboard extends BaseArtboard {
  /** @internal The native artboard. */
  public nativeArtboard: rc.Artboard;
  /** @internal The file the artboard comes from. */
  public file: RiveFile;
  /** @internal Artboards come from {@link Rive.getArtboard}. */
  constructor(artboard: rc.Artboard, _file: RiveFile) {
    super(false);
    this.nativeArtboard = artboard;
    this.file = _file;
  }
}

/**
 * An artboard of a file, for binding to an artboard property. Get one with
 * {@link Rive.getBindableArtboard} or {@link RiveFile.getBindableArtboard},
 * and set it with {@link ViewModelInstanceArtboard.value}.
 */
class BindableArtboard extends BaseArtboard implements rc.FinalizableTarget {
  /** @internal Whether destroy also releases the native artboard. */
  public selfUnref: boolean = false;
  /** @internal The native artboard. */
  public nativeArtboard: rc.BindableArtboard;
  /** @internal The native view model instance set with `viewModel`. */
  public nativeViewModel: rc.ViewModelInstance | null;
  /** @internal Artboards come from {@link Rive.getBindableArtboard}. */
  constructor(artboard: rc.BindableArtboard) {
    super(true);
    this.nativeArtboard = artboard;
  }
  /**
   * The view model instance to bind to the artboard. Set-only. Set it before
   * setting the artboard on a property: it's read at that point.
   */
  public set viewModel(value: ViewModelInstance) {
    this.nativeViewModel = value.nativeInstance;
  }
  /** @internal Releases the artboard. Called when its file is cleaned up. */
  destroy() {
    if (this.selfUnref) {
      this.nativeArtboard.unref();
      this.nativeViewModel?.unref();
    }
  }
}

class StateMachine {
  /**
   * Caches the inputs from the runtime
   */
  public readonly inputs: StateMachineInput[] = [];

  /**
   * Runtime state machine instance
   */
  public readonly instance: rc.StateMachineInstance;

  /**
   * Whether this state machine has focus nodes
   */
  public get hasFocusNodes(): boolean {
    return this.instance.hasFocusNodes();
  }

  /**
   * @constructor
   * @param stateMachine runtime state machine object
   * @param instance runtime state machine instance object
   */
  constructor(
    private stateMachine: rc.StateMachine,
    runtime: rc.RiveCanvas,
    public playing: boolean,
    private artboard: rc.Artboard,
    private onInputChange?: () => void,
  ) {
    this.instance = new runtime.StateMachineInstance(stateMachine, artboard);
    this.initInputs(runtime);
  }

  public get name(): string {
    return this.stateMachine.name;
  }

  /**
   * Returns a list of state names that have changed on this frame
   */
  public get statesChanged(): string[] {
    const names: string[] = [];
    for (let i = 0; i < this.instance.stateChangedCount(); i++) {
      names.push(this.instance.stateChangedNameByIndex(i));
    }
    return names;
  }

  /**
   * Advances the state machine instance by a given time.
   * @param time - the time to advance the animation by in seconds
   */
  public advance(time: number) {
    this.instance.advance(time);
  }

  /**
   * Advances the state machine instance by a given time and apply changes to artboard.
   * @param time - the time to advance the animation by in seconds
   * @returns false once the state machine has nothing left to animate
   */
  public advanceAndApply(time: number): boolean {
    return this.instance.advanceAndApply(time);
  }

  /**
   * Enables semantic tree tracking for this state machine instance.
   */
  public enableSemantics() {
    this.instance.enableSemantics();
  }

  /**
   * Returns the incremental semantic diff since the last call, or null
   * if semantics is not enabled or nothing changed.
   */
  public drainSemanticsDiff(): rc.SemanticsDiff | null {
    return this.instance.drainSemanticsDiff();
  }

  /**
   * Fire a semantic action (tap, increase, decrease) on a node.
   * @param nodeId - The semantic node ID to target
   * @param actionType - 0 = tap, 1 = increase, 2 = decrease
   */
  public fireSemanticAction(nodeId: number, actionType: SemanticActionType) {
    this.onInputChange?.();
    this.instance.fireSemanticAction(nodeId, actionType);
  }

  /**
   * When tools that enable accessible experiences traverse elements with focus,
   * we should call this method to focus the semantic node. It will also trigger
   * focus on any Focus listeners for this node
   * @param nodeId ID of the Semantic Node to focus
   * @returns boolean - True if focus was set, false otherwise
   */
  public focusSemanticNode(nodeId: number): boolean {
    this.onInputChange?.();
    return this.instance.focusSemanticNode(nodeId);
  }

  /**
   * Returns the number of events reported from the last advance call
   * @returns Number of events reported
   */
  public reportedEventCount(): number {
    return this.instance.reportedEventCount();
  }

  /**
   * Returns a RiveEvent object emitted from the last advance call at the given index
   * of a list of potentially multiple events. If an event at the index is not found,
   * undefined is returned.
   * @param i index of the event reported in a list of potentially multiple events
   * @returns RiveEvent or extended RiveEvent object returned, or undefined
   */
  reportedEventAt(i: number): rc.OpenUrlEvent | rc.RiveEvent | undefined {
    return this.instance.reportedEventAt(i);
  }

  /**
   * Fetches references to the state machine's inputs and caches them
   * @param runtime an instance of the runtime; needed for the SMIInput types
   */
  private initInputs(runtime: rc.RiveCanvas): void {
    // Fetch the inputs from the runtime if we don't have them
    for (let i = 0; i < this.instance.inputCount(); i++) {
      const input = this.instance.input(i);
      this.inputs.push(this.mapRuntimeInput(input, runtime));
    }
  }

  /**
   * Maps a runtime input to it's appropriate type
   * @param input
   */
  private mapRuntimeInput(
    input: rc.SMIInput,
    runtime: rc.RiveCanvas,
  ): StateMachineInput {
    if (input.type === runtime.SMIInput.bool) {
      return new StateMachineInput(
        StateMachineInputType.Boolean,
        input.asBool(),
        this.onInputChange,
      );
    } else if (input.type === runtime.SMIInput.number) {
      return new StateMachineInput(
        StateMachineInputType.Number,
        input.asNumber(),
        this.onInputChange,
      );
    } else if (input.type === runtime.SMIInput.trigger) {
      return new StateMachineInput(
        StateMachineInputType.Trigger,
        input.asTrigger(),
        this.onInputChange,
      );
    }
  }

  /**
   * Deletes the backing Wasm state machine instance; once this is called, this
   * state machine is no more.
   */
  public cleanup() {
    this.inputs.forEach((input) => {
      input.delete();
    });
    this.inputs.length = 0;
    this.instance.delete();
  }

  public bindViewModelInstance(viewModelInstance: ViewModelInstance) {
    if (viewModelInstance.runtimeInstance != null) {
      this.instance.bindViewModelInstance(viewModelInstance.runtimeInstance);
    }
  }

  /**
   * Get metadata about the state of focus if applicable for this state machine.
   * @returns FocusState - { hasFocus: boolean, expectsKeyboardInput: boolean, expectsTextInput: boolean }
   */
  public focusState(): rc.FocusState { 
    return this.instance.focusState();
  }

  /**
   * Clear focus from the Rive focus node tree.
   */
  public clearFocus(): void {
    this.onInputChange?.();
    this.instance.clearFocus();
  }
}

// #endregion

// #region animator

/**
 * Manages animation
 */
class Animator {
  /**
   * Constructs a new animator
   * @constructor
   * @param runtime Rive runtime; needed to instance animations & state machines
   * @param artboard the artboard that holds all animations and state machines
   * @param animations optional list of animations
   * @param stateMachines optional list of state machines
   */
  constructor(
    private runtime: rc.RiveCanvas,
    private artboard: rc.Artboard,
    private eventManager: EventManager,
    public readonly animations: Animation[] = [],
    public readonly stateMachines: StateMachine[] = [],
  ) {}

  /** Given to each state machine it creates; called when one of its inputs changes. */
  public onInputChange?: () => void;

  /**
   * Adds animations and state machines by their names. If names are shared
   * between animations & state machines, then the first one found will be
   * created. Best not to use the same names for these in your Rive file.
   * @param animatable the name(s) of animations and state machines to add
   * @returns a list of names of the playing animations and state machines
   */
  public add(
    animatables: string | string[],
    playing: boolean,
    fireEvent = true,
    semanticsActive = false,
  ): string[] {
    animatables = mapToStringArray(animatables);
    // If animatables is empty, play or pause everything
    if (animatables.length === 0) {
      this.animations.forEach((a) => (a.playing = playing));
      this.stateMachines.forEach((m) => (m.playing = playing));
    } else {
      // Play/pause already instanced items, or create new instances
      const instancedAnimationNames = this.animations.map((a) => a.name);
      const instancedMachineNames = this.stateMachines.map((m) => m.name);
      for (let i = 0; i < animatables.length; i++) {
        const aIndex = instancedAnimationNames.indexOf(animatables[i]);
        const mIndex = instancedMachineNames.indexOf(animatables[i]);
        if (aIndex >= 0 || mIndex >= 0) {
          if (aIndex >= 0) {
            // Animation is instanced, play/pause it
            this.animations[aIndex].playing = playing;
          } else {
            // State machine is instanced, play/pause it
            this.stateMachines[mIndex].playing = playing;
          }
        } else {
          // Try to create a new animation instance
          const anim = this.artboard.animationByName(animatables[i]);
          if (anim) {
            const newAnimation = new Animation(
              anim,
              this.artboard,
              this.runtime,
              playing,
            );
            // Display the first frame of the specified animation
            newAnimation.advance(0);
            newAnimation.apply(1.0);
            this.animations.push(newAnimation);
          } else {
            // Try to create a new state machine instance
            const sm = this.artboard.stateMachineByName(animatables[i]);
            if (sm) {
              const newStateMachine = new StateMachine(
                sm,
                this.runtime,
                playing,
                this.artboard,
                this.onInputChange,
              );
              if (semanticsActive) {
                newStateMachine.enableSemantics();
              }
              this.stateMachines.push(newStateMachine);
            }
          }
        }
      }
    }
    // Fire play/paused events for animations
    if (fireEvent) {
      if (playing) {
        this.eventManager.fire({
          type: EventType.Play,
          data: this.playing,
        });
      } else {
        this.eventManager.fire({
          type: EventType.Pause,
          data: this.paused,
        });
      }
    }

    return playing ? this.playing : this.paused;
  }

  /**
   * Adds linear animations by their names.
   * @param animatables the name(s) of animations to add
   * @param playing whether animations should play on instantiation
   */
  public initLinearAnimations(animatables: string[], playing: boolean, isFallingBackFromStateMachines = false) {
    // Play/pause already instanced items, or create new instances
    // This validation is kept to maintain compatibility with current behavior.
    // But given that it this is called during artboard initialization
    // it should probably be safe to remove.
    const instancedAnimationNames = this.animations.map((a) => a.name);
    for (let i = 0; i < animatables.length; i++) {
      const aIndex = instancedAnimationNames.indexOf(animatables[i]);
      if (aIndex >= 0) {
        this.animations[aIndex].playing = playing;
      } else {
        // Try to create a new animation instance
        const anim = this.artboard.animationByName(animatables[i]);
        if (anim) {
          const newAnimation = new Animation(
            anim,
            this.artboard,
            this.runtime,
            playing,
          );
          // Display the first frame of the specified animation
          newAnimation.advance(0);
          newAnimation.apply(1.0);
          this.animations.push(newAnimation);
        } else if (isFallingBackFromStateMachines) { // Throw LoadError if we cannot load the state machine name at all
          const smInitializationMessage = `State Machine with name ${animatables[i]} not found`;
          throw new RiveError(smInitializationMessage);
        } else {
          console.error(`Animation with name ${animatables[i]} not found.`);
        }
      }
    }
  }

  /**
   * Adds state machines by their names.
   * @param animatables the name(s) of state machines to add
   * @param playing whether state machines should play on instantiation
   */
  public initStateMachines(animatables: string[], playing: boolean, semanticsActive: boolean) {
    // Play/pause already instanced items, or create new instances
    // This validation is kept to maintain compatibility with current behavior.
    // But given that it this is called during artboard initialization
    // it should probably be safe to remove.
    const instancedStateMachineNames = this.stateMachines.map((a) => a.name);
    for (let i = 0; i < animatables.length; i++) {
      const aIndex = instancedStateMachineNames.indexOf(animatables[i]);
      if (aIndex >= 0) {
        this.stateMachines[aIndex].playing = playing;
      } else {
        // Try to create a new state machine instance
        const sm = this.artboard.stateMachineByName(animatables[i]);
        if (sm) {
          const newStateMachine = new StateMachine(
            sm,
            this.runtime,
            playing,
            this.artboard,
            this.onInputChange,
          );
          if (semanticsActive) {
            newStateMachine.enableSemantics();
          }
          this.stateMachines.push(newStateMachine);
        } else {
          console.warn(`State Machine with name ${animatables[i]} not found. Falling back to find an animation with the same name.`);
          
          // TODO: Remove this fallback in next major release as it complicates initialization.
          // In order to maintain compatibility with current behavior, if a state machine is not found
          // we look for an animation with the same name
          this.initLinearAnimations([animatables[i]], playing, true);
        }
      }
    }
  }

  /**
   * Play the named animations/state machines
   * @param animatables the names of the animations/machines to play; plays all if empty
   * @returns a list of the playing items
   */
  public play(animatables: string | string[]): string[] {
    return this.add(animatables, true);
  }

  /**
   * Advance state machines if they are paused after initialization
   */
  public advanceIfPaused(): void {
    this.stateMachines.forEach((sm) => {
      if (!sm.playing) {
        sm.advanceAndApply(0);
      }
    });
  }

  /**
   * Pauses named animations and state machines, or everything if nothing is
   * specified
   * @param animatables names of the animations and state machines to pause
   * @returns a list of names of the animations and state machines paused
   */
  public pause(animatables: string[]): string[] {
    return this.add(animatables, false);
  }

  /**
   * Set time of named animations
   * @param animations names of the animations to scrub
   * @param value time scrub value, a floating point number to which the playhead is jumped
   * @returns a list of names of the animations that were scrubbed
   */
  public scrub(animatables: string[], value: number): string[] {
    const forScrubbing = this.animations.filter((a) =>
      animatables.includes(a.name),
    );
    forScrubbing.forEach((a) => (a.scrubTo = value));
    return forScrubbing.map((a) => a.name);
  }

  /**
   * Returns a list of names of all animations and state machines currently
   * playing
   */
  public get playing(): string[] {
    return this.animations
      .filter((a) => a.playing)
      .map((a) => a.name)
      .concat(this.stateMachines.filter((m) => m.playing).map((m) => m.name));
  }

  /**
   * Returns a list of names of all animations and state machines currently
   * paused
   */
  public get paused(): string[] {
    return this.animations
      .filter((a) => !a.playing)
      .map((a) => a.name)
      .concat(this.stateMachines.filter((m) => !m.playing).map((m) => m.name));
  }

  /**
   * Stops and removes all named animations and state machines
   * @param animatables animations and state machines to remove
   * @returns a list of names of removed items
   */
  public stop(animatables?: string[] | string): string[] {
    animatables = mapToStringArray(animatables);

    // If nothing's specified, wipe them out, all of them
    let removedNames: string[] = [];
    // Stop everything
    if (animatables.length === 0) {
      removedNames = this.animations
        .map((a) => a.name)
        .concat(this.stateMachines.map((m) => m.name));
      // Clean up before emptying the arrays
      this.animations.forEach((a) => a.cleanup());
      this.stateMachines.forEach((m) => m.cleanup());
      // Empty out the arrays
      this.animations.splice(0, this.animations.length);
      this.stateMachines.splice(0, this.stateMachines.length);
    } else {
      // Remove only the named animations/state machines
      const animationsToRemove = this.animations.filter((a) =>
        animatables.includes(a.name),
      );

      animationsToRemove.forEach((a) => {
        a.cleanup();
        this.animations.splice(this.animations.indexOf(a), 1);
      });
      const machinesToRemove = this.stateMachines.filter((m) =>
        animatables.includes(m.name),
      );
      machinesToRemove.forEach((m) => {
        m.cleanup();
        this.stateMachines.splice(this.stateMachines.indexOf(m), 1);
      });
      removedNames = animationsToRemove
        .map((a) => a.name)
        .concat(machinesToRemove.map((m) => m.name));
    }

    this.eventManager.fire({
      type: EventType.Stop,
      data: removedNames,
    });

    // Return the list of animations removed
    return removedNames;
  }

  /**
   * Returns true if at least one animation is active
   */
  public get isPlaying(): boolean {
    return (
      this.animations.reduce((acc, curr) => acc || curr.playing, false) ||
      this.stateMachines.reduce((acc, curr) => acc || curr.playing, false)
    );
  }

  /**
   * Returns true if all animations are paused and there's at least one animation
   */
  public get isPaused(): boolean {
    return (
      !this.isPlaying &&
      (this.animations.length > 0 || this.stateMachines.length > 0)
    );
  }

  /**
   * Returns true if there are no playing or paused animations/state machines
   */
  public get isStopped(): boolean {
    return this.animations.length === 0 && this.stateMachines.length === 0;
  }

  /**
   * If there are no animations or state machines, add the first one found
   * @returns the name of the animation or state machine instanced
   */
  public atLeastOne(playing: boolean, fireEvent = true, semanticsActive = false): string {
    let instancedName: string;
    if (this.animations.length === 0 && this.stateMachines.length === 0) {
      if (this.artboard.animationCount() > 0) {
        // Warn only when the v3 default would actually change what plays
        if (this.artboard.stateMachineCount() > 0) {
          warnOnce(
            DeprecationKeys.defaultStateMachine,
            "No `stateMachine` was specified, so the artboard's first linear animation is playing by default. " +
              "In the next major version, the artboard's state machine will be played by default instead when one exists. " +
              "Pass the `stateMachine` parameter to adopt that behavior now.",
          );
        }
        // Add the first animation
        this.add(
          [(instancedName = this.artboard.animationByIndex(0).name)],
          playing,
          fireEvent,
        );
      } else if (this.artboard.stateMachineCount() > 0) {
        // Add the first state machine
        this.add(
          [(instancedName = this.artboard.stateMachineByIndex(0).name)],
          playing,
          fireEvent,
          semanticsActive,
        );
      }
    }
    return instancedName;
  }

  /**
   * Checks if any animations have looped and if so, fire the appropriate event
   */
  public handleLooping() {
    for (const animation of this.animations.filter((a) => a.playing)) {
      // Emit if the animation looped
      if (animation.loopValue === 0 && animation.loopCount) {
        animation.loopCount = 0;
        // This is a one-shot; if it has ended, delete the instance
        this.stop(animation.name);
      } else if (animation.loopValue === 1 && animation.loopCount) {
        this.eventManager.fire({
          type: EventType.Loop,
          data: { animation: animation.name, type: LoopType.Loop },
        });
        animation.loopCount = 0;
      }
      // Wasm indicates a loop at each time the animation
      // changes direction, so a full loop/lap occurs every
      // two loop counts
      else if (animation.loopValue === 2 && animation.loopCount > 1) {
        this.eventManager.fire({
          type: EventType.Loop,
          data: { animation: animation.name, type: LoopType.PingPong },
        });
        animation.loopCount = 0;
      }
    }
  }

  /**
   * Checks if states have changed in state machines and fires a statechange
   * event
   */
  public handleStateChanges() {
    const statesChanged: string[] = [];
    for (const stateMachine of this.stateMachines.filter((sm) => sm.playing)) {
      statesChanged.push(...stateMachine.statesChanged);
    }
    if (statesChanged.length > 0) {
      this.eventManager.fire({
        type: EventType.StateChange,
        data: statesChanged,
      });
    }
  }

  public handleAdvancing(time: number) {
    this.eventManager.fire({
      type: EventType.Advance,
      data: time,
    });
  }
}

// #endregion

// #region events

/** The types of event you can subscribe to with {@link Rive.on}. */
export enum EventType {
  /**
   * The file loaded. On a {@link Rive}, the data is the `src` URL, or
   * `"buffer"` otherwise. On a {@link RiveFile}, it's the file.
   */
  Load = "load",
  /** The file failed to load. The data is the error message. */
  LoadError = "loaderror",
  /** Playback started. The data is the names of what's playing. */
  Play = "play",
  /** Playback paused. The data is the names of what's paused. */
  Pause = "pause",
  /** Playback stopped. The data is the names of what was stopped. */
  Stop = "stop",
  /**
   * @deprecated Loop events are deprecated and will be removed in a future
   *   major version. They're only reported for linear animation playback,
   *   which is also deprecated: use a state machine to control playback and
   *   data binding to react to changes instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
   */
  Loop = "loop",
  /**
   * @deprecated The runtime never fires this event. It will be removed in a
   *   future major version.
   */
  Draw = "draw",
  /**
   * The artboard advanced: once per frame, and also right after pointer input.
   * The data is the seconds it advanced by.
   */
  Advance = "advance",
  /**
   * @deprecated Subscribing to state change events at runtime is deprecated
   *   and will be removed in a future major version. Use data binding (view
   *   model property observers) or state machine actions instead. See
   *   {@link https://rive.app/docs/editor/state-machine/states#actions}.
   */
  StateChange = "statechange",
  /**
   * @deprecated Subscribing to Rive Events at runtime is deprecated and will
   *   be removed in a future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
   */
  RiveEvent = "riveevent",
  /** @internal Audio availability changes. */
  AudioStatusChange = "audiostatuschange", // TODO: split from public events.
}

/**
 * The data of a Rive Event.
 *
 * @deprecated Subscribing to Rive Events at runtime is deprecated and will be
 *   removed in a future major version. Use data binding instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
 */
export type RiveEventPayload = rc.RiveEvent | rc.OpenUrlEvent;

const riveEventsDeprecationWarning =
  "Subscribing to Rive Events at runtime is deprecated and will be removed in a future major version: " +
  "please use data binding instead. See " +
  "https://rive.app/docs/runtimes/web/rive-events for how to migrate.";

const stateMachineInputsDeprecationWarning =
  "State machine inputs are deprecated and will be removed in a future major version: " +
  "please use data binding properties instead. See " +
  "https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs for how to migrate.";

const textRunsDeprecationWarning =
  "Text run APIs are deprecated and will be removed in a future major version: " +
  "please use data binding instead. See " +
  "https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime for how to migrate.";

const loopEventsDeprecationWarning =
  "Loop events are deprecated and will be removed in a future major version: " +
  "they are only reported for linear animation playback, which is deprecated. " +
  "Use a state machine to control playback and data binding to react to changes instead. See " +
  "https://rive.app/docs/editor/data-binding/migration-guide for how to migrate.";

const stateChangeEventsDeprecationWarning =
  "Subscribing to state change events at runtime is deprecated and will be removed in a future major version: " +
  "use data binding (view model property observers) or state machine actions to react to " + 
  "changes from your graphic instead. See " +
  "https://rive.app/docs/editor/state-machine/states#actions for how to migrate.";

/**
 * The deprecations this runtime warns about. Each warning prints its own id,
 * so you can copy it straight out of the console into
 * {@link Rive.suppressDeprecationWarnings}.
 */
export const DeprecationKeys = {
  animationNames: "animation-names",
  animationsParam: "animations-param",
  defaultStateMachine: "default-state-machine",
  legacyConstructors: "legacy-constructors",
  legacyUnsubscribe: "legacy-unsubscribe",
  loopEvents: "loop-events",
  namesArray: "names-array",
  riveEvents: "rive-events",
  scrub: "scrub",
  stateChangeEvents: "state-change-events",
  stateMachineInputs: "state-machine-inputs",
  stateMachinesParam: "state-machines-param",
  textRuns: "text-runs",
} as const;

/**
 * An id accepted by {@link Rive.suppressDeprecationWarnings}, as either a
 * {@link DeprecationKeys} entry or the string literal it holds.
 */
export type DeprecationId =
  (typeof DeprecationKeys)[keyof typeof DeprecationKeys];

// Derived from `DeprecationKeys`
const deprecationIds = new Set<string>(
  Object.keys(DeprecationKeys).map(
    (name) => DeprecationKeys[name as keyof typeof DeprecationKeys],
  ),
);

// Deprecations that a consumer has opted out of. Kept at module scope so
// `warnOnce` can read it without referencing the `Rive` class
const suppressedDeprecations = new Set<DeprecationId>();

/** @internal Backing store for `Rive.suppressDeprecationWarnings`. */
const setSuppressedDeprecations = (ids: readonly DeprecationId[]): void => {
  suppressedDeprecations.clear();
  if (!Array.isArray(ids)) {
    console.warn(
      "[Rive] `suppressDeprecationWarnings` expects an array of deprecation ids, " +
        `received ${typeof ids}. Nothing was suppressed.`,
    );
    return;
  }
  for (const id of ids) {
    if (deprecationIds.has(id)) {
      suppressedDeprecations.add(id);
    }
  }
};

// Deprecation warnings already emitted; each is logged at most once per page
// session to avoid flooding the console when many instances are created.
const emittedWarnings = new Set<string>();

/**
 * Logs a deprecation warning at most once per page session, unless its id has
 * been passed to `Rive.suppressDeprecationWarnings`.
 */
const warnOnce = (id: DeprecationId, message: string) => {
  if (suppressedDeprecations.has(id)) {
    return;
  }
  const key = `${id}:${message}`;
  if (emittedWarnings.has(key)) {
    return;
  }
  emittedWarnings.add(key);
  console.warn(
    `[Rive: ${id}] ${message}\n` +
      `To suppress this warning, set Rive.suppressDeprecationWarnings = ["${id}"]`,
  );
};

/**
 * Warns that a playback-control method received an array of names; the next
 * major version restricts these parameters to a single string, since playing
 * multiple animations or state machines at once will not be supported.
 */
const warnIfNamesArray = (
  names: string | string[] | undefined,
  methodName: string,
) => {
  if (Array.isArray(names)) {
    warnOnce(
      DeprecationKeys.namesArray,
      `Passing an array of names to \`${methodName}()\` is deprecated: in the next major version this parameter will be a single string, and playing multiple animations or state machines at once will not be supported.`,
    );
  }
};

/**
 * Warns that a playback-control method received linear animation names;
 * name-based control remains supported for state machines only, so
 * user-specified linear animation names are going away in a future major
 * version.
 */
const warnDeprecatedAnimationNames = (methodName: string) => {
  warnOnce(
    DeprecationKeys.animationNames,
    `Passing linear animation names to \`${methodName}()\` is deprecated and will be removed in a future major version: ` +
      "Pass a single state machine name to control playback instead.",
  );
};

/**
 * An event passed to an {@link EventCallback}: a playback change such as play,
 * pause or stop, a load, or a Rive Event reported by the state machine.
 */
export interface Event {
  /** What happened. */
  type: EventType;
  /** Details of the event. Each {@link EventType} says what it holds. */
  data?: string | string[] | LoopEvent | number | RiveEventPayload | RiveFile;
}

/**
 * How a linear animation loops: one-shot, loop or ping-pong.
 *
 * @deprecated Loop events are deprecated and will be removed in a future
 *   major version. They're only reported for linear animation playback,
 *   which is also deprecated: use a state machine to control playback and
 *   data binding to react to changes instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
 */
export enum LoopType {
  /** Plays once and stops. */
  OneShot = "oneshot", // has value 0 in runtime
  /** Starts again from the beginning at the end. */
  Loop = "loop", // has value 1 in runtime
  /** Plays forward, then backward, and repeats. */
  PingPong = "pingpong", // has value 2 in runtime
}

/**
 * The data of a {@link EventType.Loop} event.
 *
 * @deprecated Loop events are deprecated and will be removed in a future
 *   major version. They're only reported for linear animation playback,
 *   which is also deprecated: use a state machine to control playback and
 *   data binding to react to changes instead. See
 *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
 */
export interface LoopEvent {
  /** The name of the animation that looped. */
  animation: string;
  /** How the animation loops. */
  type: LoopType;
}

/**
 * A callback for {@link Rive.on} and {@link RiveFile.on}, called with each
 * event of the type it was registered for.
 */
export type EventCallback = (event: Event) => void;

/** An event type and the callback subscribed to it. */
export interface EventListener {
  /** The type of event subscribed to. */
  type: EventType;
  /** Called with each event of that type. */
  callback: EventCallback;
}

/**
 * A callback for {@link Rive.enableFPSCounter}, called about once a second
 * with the measured frames per second.
 */
export type FPSCallback = (fps: number) => void;

// Manages Rive events and listeners
class EventManager {
  constructor(private listeners: EventListener[] = []) {}

  // Gets listeners of specified type
  private getListeners(type: EventType): EventListener[] {
    return this.listeners.filter((e) => e.type === type);
  }

  // Adds a listener
  public add(listener: EventListener): void {
    if (!this.listeners.includes(listener)) {
      this.listeners.push(listener);
    }
  }

  /**
   * Removes a listener
   * @param listener the listener with the callback to be removed
   */
  public remove(listener: EventListener): void {
    // We can't simply look for the listener as it'll be a different instance to
    // one originally subscribed. Find all the listeners of the right type and
    // then check their callbacks which should match.
    for (let i = 0; i < this.listeners.length; i++) {
      const currentListener = this.listeners[i];
      if (currentListener.type === listener.type) {
        if (currentListener.callback === listener.callback) {
          this.listeners.splice(i, 1);
          break;
        }
      }
    }
  }

  /**
   * Clears all listeners of specified type, or every listener if no type is
   * specified
   * @param type the type of listeners to clear, or all listeners if not
   * specified
   */
  public removeAll(type?: EventType) {
    if (!type) {
      this.listeners.splice(0, this.listeners.length);
    } else {
      this.listeners
        .filter((l) => l.type === type)
        .forEach((l) => this.remove(l));
    }
  }

  // Fires an event
  public fire(event: Event): void {
    const eventListeners = this.getListeners(event.type);
    eventListeners.forEach((listener) => listener.callback(event));
  }
}

// #endregion

// #region Manages a queue of tasks

/**
 * @internal A queued action, and optionally an event, run once the file has
 * loaded.
 */
export interface Task {
  action?: VoidCallback;
  event?: Event;
}

// Manages a queue of tasks
class TaskQueueManager {
  private queue: Task[] = [];

  constructor(private eventManager: EventManager) {}

  // Adds a task top the queue
  public add(task: Task): void {
    this.queue.push(task);
  }

  // Processes all tasks in the queue
  public process(): void {
    while (this.queue.length > 0) {
      const task = this.queue.shift();
      if (task?.action) {
        task.action();
      }
      if (task?.event) {
        this.eventManager.fire(task.event);
      }
    }
  }
}

// #endregion

// #region Audio

enum SystemAudioStatus {
  AVAILABLE,
  UNAVAILABLE,
}

// Class to handle audio context availability and status changes
class AudioManager extends EventManager {
  private _started: boolean = false;
  private _enabled: boolean = false;

  private _status: SystemAudioStatus = SystemAudioStatus.UNAVAILABLE;
  private _audioContext: AudioContext;

  private async delay(time: number) {
    return new Promise((resolve) => setTimeout(resolve, time));
  }

  private async timeout() {
    return new Promise((_, reject) => setTimeout(reject, 50));
  }

  // Alerts animations on status changes and removes the listeners to avoid alerting twice.
  private reportToListeners() {
    this.fire({ type: EventType.AudioStatusChange });
    this.removeAll();
  }

  /**
   * The audio context has been resolved.
   * Alert any listeners that we can now play audio.
   * Rive will now play audio at the configured volume.
   */
  private async enableAudio() {
    if (!this._enabled) {
      this._enabled = true;
      this._status = SystemAudioStatus.AVAILABLE;
      this.reportToListeners();
    }
  }

  /**
   * Check if we are able to play audio.
   *
   * We currently check the audio context, when resume() returns before a timeout we know that the
   * audio context is running and we can enable audio.
   */
  private async testAudio() {
    if (
      this._status === SystemAudioStatus.UNAVAILABLE &&
      this._audioContext !== null
    ) {
      // if the audio context is not available, it will never resume,
      // so the timeout will throw after 50ms and a new cycle will start
      try {
        await Promise.race([this._audioContext.resume(), this.timeout()]);
        this.enableAudio();
      } catch {
        // we expect the promise race to timeout, which we ignore.
      }
    }
  }

  /**
   * Establish audio for use with rive.
   * We both test if we can use audio intermittently and listen for user interaction.
   * The aim is to enable audio playback as soon as the browser allows this.
   */
  private async _establishAudio() {
    if (!this._started) {
      this._started = true;
      // If window doesn't exist we assume they are not in a browser context
      // so audio will not be blocked
      if (typeof window == "undefined") {
        this.enableAudio();
      } else {
        this._audioContext = new AudioContext();
        this.listenForUserAction();
        while (this._status === SystemAudioStatus.UNAVAILABLE) {
          await this.testAudio();
          await this.delay(1000);
        }
      }
    }
  }

  private listenForUserAction() {
    // NOTE: AudioContexts are ready immediately if requested in a ui callback
    // we *could* re request one in this listener.
    const _clickListener = async () => {
      // note this has "better" results than calling `await this.testAudio()`
      // as we force audio to be enabled in the current thread, rather than chancing
      // the thread to be passed over for some other async context

      this.enableAudio();
    };
    // NOTE: we should test this on mobile/pads
    document.addEventListener("pointerdown", _clickListener, {
      once: true,
    });
  }

  /**
   * Establish the audio context for rive, this lets rive know that we can play audio.
   */
  public async establishAudio() {
    this._establishAudio();
  }

  public get systemVolume() {
    if (this._status === SystemAudioStatus.UNAVAILABLE) {
      // We do an immediate test to avoid depending on the delay of the running test
      this.testAudio();
      return 0;
    }
    return 1;
  }

  public get status(): SystemAudioStatus {
    return this._status;
  }
}

const audioManager = new AudioManager();

// #endregion

// #region Observers

type ObservedObject = {
  onResize: Function;
  element: HTMLCanvasElement;
};

type MyResizeObserverType = {
  observe: Function;
  unobserve: Function;
  disconnect: Function;
};

class FakeResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const MyResizeObserver = globalThis.ResizeObserver || FakeResizeObserver;

/**
 * This class takes care of any observers that will be attached to an animation.
 * It should be treated as a singleton because observers are much more performant
 * when used for observing multiple elements by a single instance.
 */

class ObjectObservers {
  private _elementsMap: Map<HTMLCanvasElement, ObservedObject> = new Map();

  private _resizeObserver: MyResizeObserverType;

  constructor() {
    this._resizeObserver = new MyResizeObserver(this._onObserved);
  }

  /**
   * Resize observers trigger both when the element changes its size and also when the
   * element is added or removed from the document.
   */
  private _onObservedEntry = (entry: ResizeObserverEntry) => {
    const observed = this._elementsMap.get(entry.target as HTMLCanvasElement);
    // An entry queued before remove() can still arrive after it.
    if (observed) {
      observed.onResize(
        entry.target.clientWidth == 0 || entry.target.clientHeight == 0,
      );
    } else {
      this._resizeObserver.unobserve(entry.target);
    }
  };

  private _onObserved = (entries: ResizeObserverEntry[]) => {
    entries.forEach(this._onObservedEntry);
  };

  // Adds an observable element
  public add(element: HTMLCanvasElement, onResize: Function) {
    let observed: ObservedObject = {
      onResize,
      element,
    };
    this._elementsMap.set(element, observed);
    this._resizeObserver.observe(element);
    return observed;
  }

  // Removes an observable element
  public remove(observed: ObservedObject) {
    this._resizeObserver.unobserve(observed.element);
    this._elementsMap.delete(observed.element);
  }
}

const observers = new ObjectObservers();

// #endregion

// #region Rive

let nextRiveInstanceId = 0;

// Instances whose requestAnimationFrame stopped because they settled.
const settledInstances = new Set<Rive>();
// Live instances created with enableSettling.
let settlingEnabledInstanceCount = 0;
// Bumped by every asset change. The change has no owning instance to wake, so
// draw() compares this to its frame-start value and doesn't settle if it moved.
let assetGeneration = 0;

/** Options for creating a {@link Rive} instance. */
export interface RiveParameters {
  /** The canvas to draw to. Required. */
  canvas: HTMLCanvasElement | OffscreenCanvas;
  /**
   * The URL of the `.riv` file to load. The runtime fetches it. Use this,
   * `buffer` or `riveFile`.
   */
  src?: string;
  /**
   * The contents of a `.riv` file, if you fetch it yourself. Use this, `src`
   * or `riveFile`.
   */
  buffer?: ArrayBuffer;
  /**
   * A file loaded separately with {@link RiveFile}, to share one file between
   * several instances. Use this, `src` or `buffer`.
   */
  riveFile?: RiveFile;
  /** The name of the artboard to display. */
  artboard?: string;
  /** The name of the state machine to play. */
  stateMachine?: string;
  /**
   * @deprecated Starting playback with named animations is deprecated and
   *   will be removed in a future major version. Use
   *   {@link RiveParameters.stateMachine} instead.
   */
  animations?: string | string[];
  /**
   * @deprecated Playing several state machines at once is deprecated and will
   *   be removed in a future major version. Use
   *   {@link RiveParameters.stateMachine} with a single name instead.
   */
  stateMachines?: string | string[];
  /**
   * How the artboard is fit and aligned in the canvas.
   *
   * @defaultValue `new Layout()`: {@link Fit.Contain}, {@link Alignment.Center}
   */
  layout?: Layout;
  /**
   * When true, the state machine starts playing as soon as the file loads.
   * Otherwise it waits, paused, for {@link Rive.play}.
   *
   * @defaultValue false
   */
  autoplay?: boolean;
  /**
   * When true, `@rive-app/webgl2` draws every canvas through one shared
   * offscreen WebGL context instead of a context per canvas. Use it to show
   * more graphics on a page than the browser allows WebGL contexts. Not
   * supported with deferred rendering. Other packages ignore it.
   *
   * @defaultValue false
   */
  useOffscreenRenderer?: boolean;
  /**
   * Renders with inkbleed antialiasing instead of MSAA, which turns off the
   * canvas's native MSAA. WebGL2 and WebGPU only. Fills that don't use the
   * clockwise fill rule are converted to clockwise on a best-effort basis.
   * Toggle it later with {@link Rive.inkbleed}, which only works if it's
   * enabled here.
   *
   * @experimental
   */
  enableInkbleed?: boolean;
  /**
   * The tab index to give the canvas element when the graphic has Focus
   * nodes. Only applied if the canvas has no tab index of its own (`-1`).
   *
   * @defaultValue 0
   */
  tabIndex?: number;
  /** Options for how Rive manages browser focus. */
  focusOptions?: RiveFocusOptions;
  /** Options for gamepad input. */
  gamepadOptions?: RiveGamepadOptions;
  /**
   * When true, the runtime loads the file's assets that are hosted on Rive's
   * CDN.
   *
   * @defaultValue true
   */
  enableRiveAssetCDN?: boolean;
  /**
   * Decode parts of the file the first time they're used instead of at
   * import. Only applies when this instance loads its own file (`src` or
   * `buffer`), where it's forwarded to that file as
   * {@link RiveFileParameters.deferDecoding}. With a `riveFile`, the file's
   * own setting wins.
   *
   * @defaultValue false
   */
  deferDecoding?: boolean;
  /**
   * The Rive Cloud namespace this instance's file reaches, as
   * {@link RiveFileParameters.cloud}. Only applies when this instance loads
   * its own file (`src` or `buffer`).
   *
   * @experimental
   */
  cloud?: CloudOptions;
  /**
   * Names of registered Rive Runtime Extensions granted to this instance's
   * file, as {@link RiveFileParameters.runtimeExtensionGrants}. Only applies
   * when this instance loads its own file (`src` or `buffer`).
   *
   * @experimental
   */
  runtimeExtensionGrants?: (string | RiveRuntimeExtensionGrant)[];
  /**
   * When to build semantic trees and the accessibility DOM overlay.
   *
   * @defaultValue {@link SemanticMode.Disabled}
   * @experimental
   */
  semanticsMode?: SemanticMode;
  /**
   * Options for the accessibility overlay container.
   *
   * @experimental
   */
  semanticsOptions?: RiveSemanticsOptions;
  /**
   * When true, turns off Rive Listeners: state machines don't receive
   * pointer, keyboard or gamepad input, and no event listeners for them are
   * attached to the canvas.
   */
  shouldDisableRiveListeners?: boolean;
  /**
   * When true, turns off gamepad input: connected controllers aren't read and
   * the state machine receives no gamepad events.
   */
  shouldDisableGamepad?: boolean;
  /**
   * When true, touch drags on the canvas still scroll the page on touch
   * devices. Otherwise Rive Listeners may prevent scrolling on the canvas.
   */
  isTouchScrollEnabled?: boolean;
  /**
   * When true, the runtime acts on special Rive Events itself. For example,
   * when the state machine reports an OpenUrlEvent, the browser may open its
   * URL. Off by default to prevent unwanted side effects: handle these
   * events by subscribing to {@link EventType.RiveEvent} instead.
   *
   * @defaultValue false
   * @deprecated Subscribing to Rive Events at runtime is deprecated and will
   *   be removed in a future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
   */
  automaticallyHandleEvents?: boolean;
  /**
   * When true, binds the artboard's default view model instance, and a
   * default instance of each global view model, on load.
   */
  autoBind?: boolean;
  /**
   * When true, Rive Listeners get a pointer exit when the pointer leaves the
   * canvas.
   */
  dispatchPointerExit?: boolean;
  /** When true, Rive Listeners receive every touch, not only the first. */
  enableMultiTouch?: boolean;
  /**
   * Set to false to keep a drag listener or script from locking the pointer
   * through the browser's Pointer Lock API.
   *
   * @defaultValue true
   */
  enablePointerLock?: boolean;
  /** When the render loop draws a frame. */
  drawingOptions?: DrawOptimizationOptions;
  /**
   * Stop the render loop once every playing state machine has nothing left to
   * animate, and restart it when something changes: pointer, keyboard, focus
   * or gamepad input, state machine inputs, view model values, text runs,
   * assets, layout or size. It keeps running while a script is in a
   * multiplayer room. While stopped, {@link Rive.isSettled} is true and
   * nothing is advanced or drawn. Changes the runtime can't see (for example
   * writing `canvas.width` directly) need a {@link Rive.drawFrame} call.
   * Linear animations without a state machine never settle. Will be on by
   * default in the next major version.
   *
   * @defaultValue false
   */
  enableSettling?: boolean;
  /**
   * Render GPU Canvas content, which draws through the deferred renderer.
   *
   * Only applies when this instance loads its own file (`src` or `buffer`),
   * where it's forwarded to that file as
   * {@link RiveFileParameters.enableGPUCanvas}. With a `riveFile`, the file's
   * own setting wins, since a file's mode is fixed at import.
   *
   * @defaultValue false
   * @experimental
   */
  enableGPUCanvas?: boolean;
  /**
   * Lets this instance show its file in a headset through WebXR: call
   * `enterXR()` from a click to start. It turns on `enableGPUCanvas` and keeps
   * the canvas on the page, off the replay worker, since WebXR lives on the
   * page. It has to be chosen up front because the canvas's drawing context
   * is made for it. Only on the `@rive-app/webgl2` and `@rive-app/webgpu`
   * packages.
   *
   * @defaultValue false
   * @experimental
   */
  xr?: boolean;
  /**
   * Whether this instance may render on the replay worker shared by every
   * instance on the page. Only matters with `enableGPUCanvas` on a threaded
   * build whose worker is on: the default on `@rive-app/webgl2-threads`, and
   * on `@rive-app/webgpu` after `RuntimeLoader.setReplayWorker(true)`. Set it
   * to false to keep this instance's rendering on the page's thread.
   *
   * A canvas handed to the worker stays there: its `width` and `height` still
   * work, but it can no longer give out a context of its own.
   *
   * @defaultValue true
   * @experimental
   */
  useReplayWorker?: boolean;
  /**
   * Emit `performance.mark` and `performance.measure` entries for load
   * lifecycle events and the first 3 frames. Useful for profiling Rive's
   * share of load and render time in browser devtools.
   *
   * @defaultValue false
   */
  enablePerfMarks?: boolean;
  /**
   * Called once the file has loaded and the artboard is ready. `event.data`
   * is the `src` URL, or `"buffer"` otherwise. The same as subscribing to
   * {@link EventType.Load}.
   */
  onLoad?: EventCallback;
  /**
   * Called if the file, the artboard or the state machine fails to load.
   * `event.data` is the error message. The same as subscribing to
   * {@link EventType.LoadError}.
   */
  onLoadError?: EventCallback;
  /**
   * Called when playback starts. `event.data` is the names of the state
   * machines and animations playing. The same as subscribing to
   * {@link EventType.Play}.
   */
  onPlay?: EventCallback;
  /**
   * Called when playback pauses. `event.data` is the names of the state
   * machines and animations paused. The same as subscribing to
   * {@link EventType.Pause}.
   */
  onPause?: EventCallback;
  /**
   * Called when playback stops. `event.data` is the names of the state
   * machines and animations stopped. The same as subscribing to
   * {@link EventType.Stop}.
   */
  onStop?: EventCallback;
  /**
   * @deprecated Loop events are deprecated and will be removed in a future
   *   major version. They're only reported for linear animation playback,
   *   which is also deprecated: use a state machine to control playback and
   *   data binding to react to changes instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
   */
  onLoop?: EventCallback;
  /**
   * @deprecated Subscribing to state change events at runtime is deprecated
   *   and will be removed in a future major version. Use data binding (view
   *   model property observers) or state machine actions instead. See
   *   {@link https://rive.app/docs/editor/state-machine/states#actions}.
   */
  onStateChange?: EventCallback;
  /**
   * Called each time the artboard advances: once per frame, and also right
   * after pointer input. `event.data` is the seconds it advanced by. The same
   * as subscribing to {@link EventType.Advance}.
   */
  onAdvance?: EventCallback;
  /**
   * Loads the file's assets yourself, such as images, fonts and audio
   * hosted elsewhere. See {@link AssetLoadCallback}.
   */
  assetLoader?: AssetLoadCallback;
  /** @deprecated Use {@link RiveParameters.onLoad} instead. */
  onload?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onLoadError} instead. */
  onloaderror?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onPlay} instead. */
  onplay?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onPause} instead. */
  onpause?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onStop} instead. */
  onstop?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onLoop} instead. */
  onloop?: EventCallback;
  /** @deprecated Use {@link RiveParameters.onStateChange} instead. */
  onstatechange?: EventCallback;
}

/** Options for {@link Rive.load}. */
export interface RiveLoadParameters {
  /** The URL of the `.riv` file to load. Use this, `buffer` or `riveFile`. */
  src?: string;
  /**
   * The contents of a `.riv` file, if you fetch it yourself. Use this, `src`
   * or `riveFile`.
   */
  buffer?: ArrayBuffer;
  /**
   * A file loaded separately with {@link RiveFile}. Use this, `src` or
   * `buffer`.
   */
  riveFile?: RiveFile;
  /**
   * When true, the state machine starts playing as soon as the file loads.
   *
   * @defaultValue false
   */
  autoplay?: boolean;
  /**
   * When true, binds the artboard's default view model instance, and a
   * default instance of each global view model, on load.
   *
   * @defaultValue false
   */
  autoBind?: boolean;
  /** The name of the artboard to display. */
  artboard?: string;
  /** The name of the state machine to play. */
  stateMachine?: string;
  /**
   * @deprecated Starting playback with named animations is deprecated and
   *   will be removed in a future major version. Use
   *   {@link RiveLoadParameters.stateMachine} instead.
   */
  animations?: string | string[];
  /**
   * @deprecated Playing several state machines at once is deprecated and will
   *   be removed in a future major version. Use
   *   {@link RiveLoadParameters.stateMachine} with a single name instead.
   */
  stateMachines?: string | string[];
  /**
   * As {@link RiveParameters.useOffscreenRenderer}.
   *
   * @defaultValue false
   */
  useOffscreenRenderer?: boolean;
  /**
   * Set this in the constructor: see
   * {@link RiveParameters.shouldDisableRiveListeners}.
   */
  shouldDisableRiveListeners?: boolean;
  /**
   * As {@link RiveParameters.tabIndex}. Only applied if the canvas has no tab
   * index of its own, so it doesn't replace one set by an earlier load.
   */
  tabIndex?: number;
  /**
   * When to build semantic trees and the accessibility DOM overlay.
   *
   * @defaultValue {@link SemanticMode.Disabled}, even if set before
   * @experimental
   */
  semanticsMode?: SemanticMode;
  /**
   * Options for the accessibility overlay container. Leave out to keep the
   * ones set before.
   *
   * @experimental
   */
  semanticsOptions?: RiveSemanticsOptions;
  /**
   * Render GPU Canvas content, which draws through the deferred renderer.
   * Forwarded to the file this instance loads. With a `riveFile`, the file's
   * own setting wins. Leave out to keep the current setting: pass `false` to
   * turn it off.
   *
   * @defaultValue The instance's current setting
   * @experimental
   */
  enableGPUCanvas?: boolean;
}

/** Options for {@link Rive.reset}. */
export interface RiveResetParameters {
  /** The name of the artboard to display. Leave out for the default one. */
  artboard?: string;
  /** The name of the state machine to play. */
  stateMachine?: string;
  /**
   * @deprecated Starting playback with named animations is deprecated and
   *   will be removed in a future major version. Use
   *   {@link RiveResetParameters.stateMachine} instead.
   */
  animations?: string | string[];
  /**
   * @deprecated Playing several state machines at once is deprecated and will
   *   be removed in a future major version. Use
   *   {@link RiveResetParameters.stateMachine} with a single name instead.
   */
  stateMachines?: string | string[];
  /**
   * When true, the state machine starts playing after the reset.
   *
   * @defaultValue false, even if the instance was created with `autoplay`
   */
  autoplay?: boolean;
  /**
   * When true, binds the artboard's default view model instance, and a
   * default instance of each global view model, after the reset.
   *
   * @defaultValue false, even if the instance was created with `autoBind`
   */
  autoBind?: boolean;
}

/** Options for creating a {@link RiveFile}. */
export interface RiveFileParameters {
  /** The URL of the `.riv` file to load. Use this or `buffer`. */
  src?: string;
  /** The contents of a `.riv` file, if you fetch it yourself. */
  buffer?: ArrayBuffer;
  /**
   * Loads the file's assets yourself, such as images, fonts and audio hosted
   * elsewhere. See {@link AssetLoadCallback}.
   */
  assetLoader?: AssetLoadCallback;
  /**
   * When true, the runtime loads the file's assets that are hosted on Rive's
   * CDN.
   *
   * @defaultValue true
   */
  enableRiveAssetCDN?: boolean;
  /**
   * Decode parts of the file the first time they're used instead of at
   * import, keeping a copy of their bytes until then. Speeds up loading files
   * with many artboards, animations or view model instances when only some of
   * them are used:
   *
   * - Animations decode the first time they're played.
   * - Artboards decode the first time they're instanced. The default artboard
   *   (the first) still decodes at import.
   * - View model instances decode the first time they're handed out. Their
   *   names and counts are read without decoding.
   *
   * Listing a file's {@link Rive.contents} decodes every artboard. Fixed at
   * import.
   *
   * @defaultValue false
   */
  deferDecoding?: boolean;
  /**
   * The Rive Cloud namespace this file's scripts reach with `rive/cloud`, in
   * place of the page's (see {@link RuntimeLoader.setCloud}), so files on one
   * page can each reach their own. Fixed at import. Only `@rive-app/webgl2`,
   * `@rive-app/webgl2-threads` and `@rive-app/webgpu` have Rive Cloud;
   * elsewhere this warns and the file's Cloud calls fail.
   *
   * @experimental
   */
  cloud?: CloudOptions;
  /**
   * Registered Rive Runtime Extensions (see
   * {@link RuntimeLoader.registerRuntimeExtension}) granted to this file's
   * scripts: a name, or `{ name, config }` whose config string the extension
   * reads during calls with `rt.grantConfig()`. Fixed at import; the grant is
   * released with the file.
   *
   * @experimental
   */
  runtimeExtensionGrants?: (string | RiveRuntimeExtensionGrant)[];
  /**
   * Called once the file loads. `event.data` is the file. The same as
   * subscribing to {@link EventType.Load}.
   */
  onLoad?: EventCallback;
  /**
   * Called if the file fails to load. `event.data` is the error message. The
   * same as subscribing to {@link EventType.LoadError}.
   */
  onLoadError?: EventCallback;
  /**
   * Emit `performance.mark` and `performance.measure` entries for load
   * lifecycle events.
   *
   * @defaultValue false
   */
  enablePerfMarks?: boolean;
  /**
   * Render GPU Canvas content in this file, importing it through a deferred
   * rendering session.
   *
   * Fixed at import, with no setter: a file's resources are typed by the
   * factory that made them and can never switch. The session records for the
   * one canvas that displays the file, so a second {@link Rive} instance
   * sharing this file re-imports it into a session of its own.
   *
   * @defaultValue false
   * @experimental
   */
  enableGPUCanvas?: boolean;
  /**
   * @experimental Lets the file's scripts see a headset's views. Implies
   * `enableGPUCanvas`. See {@link RiveParameters.xr}.
   */
  xr?: boolean;
}

/**
 * Resolves which animation/state machine names playback should start with.
 * The `stateMachine` parameter takes priority; the deprecated plural
 * `animations`/`stateMachines` parameters apply only when it
 * is not provided.
 */
const resolveStartingPlayback = ({
  stateMachine,
  animations,
  stateMachines,
}: {
  stateMachine?: string;
  animations?: string | string[];
  stateMachines?: string | string[];
}): {
  startingAnimationNames: string[];
  startingStateMachineNames: string[];
} => {
  if (animations !== undefined) {
    warnOnce(
      DeprecationKeys.animationsParam,
      "The `animations` parameter is deprecated and will be removed in a future major version: please use the `stateMachine` parameter to play a state machine instead.",
    );
  }
  if (stateMachines !== undefined) {
    warnOnce(
      DeprecationKeys.stateMachinesParam,
      "The `stateMachines` parameter is deprecated: please use `stateMachine` with a single state machine name instead.",
    );
  }
  if (stateMachine) {
    return {
      startingAnimationNames: [],
      startingStateMachineNames: [stateMachine],
    };
  }
  return {
    startingAnimationNames: mapToStringArray(animations),
    startingStateMachineNames: mapToStringArray(stateMachines),
  };
};

/**
 * A Rive file loaded on its own, to share between several {@link Rive}
 * instances through {@link RiveParameters.riveFile}, or to read its view
 * models and artboards.
 */
export class RiveFile implements rc.FinalizableTarget {
  // Error message for missing source or buffer
  private static readonly missingErrorMessage: string =
    "Rive source file or data buffer required";

  // Error message for file load error
  private static readonly fileLoadErrorMessage: string =
    "The file failed to load";

  // A url to a Rive file; may be undefined if a buffer is specified
  private src: string;

  // Raw Rive file data; may be undefined if a src is specified
  private buffer: ArrayBuffer;

  // Wasm runtime
  private runtime: rc.RiveCanvas;

  // Runtime file
  private file: rc.File;

  // AssetLoadCallback: allows customizing asset loading for images and fonts.
  private assetLoader: AssetLoadCallback;

  // Allow the runtime to automatically load assets hosted in Rive's runtime.
  private enableRiveAssetCDN: boolean = true;

  // Decode parts of the file on first use instead of at import.
  private deferDecoding: boolean = false;

  // The Rive Cloud namespace this file's scripts reach, if not the page's.
  private cloud?: CloudOptions;

  // Names of runtime extensions granted to this file.
  private runtimeExtensionGrants?: (string | RiveRuntimeExtensionGrant)[];

  // When true, emits performance.mark/measure entries during RiveFile load.
  private enablePerfMarks: boolean = false;

  // Holds event listeners
  private eventManager: EventManager;

  private referenceCount: number = 0;

  private destroyed: boolean = false;

  /** @internal Whether cleanup also releases the native file. */
  public selfUnref: boolean = false;

  private bindableArtboards: BindableArtboard[] = [];

  // Deferred rendering was requested; the session may still be null if this
  // build has no deferred support.
  private deferred: boolean = false;

  // The session this file imported through, null when immediate. Owned here:
  // it has to outlive the file, so it is deleted after the file is released.
  private session: rc.DeferredSession | null = null;
  private xr: boolean = false;

  // Attaching is once per session: a detached session can never replay again,
  // so a claimed file re-imports for the next instance implicitly. Mirrors the native
  // latch (WebGL2DeferredSession::everBound, C2DDeferredSession::claim).
  private _sessionClaimed: boolean = false;

  // Releasing this file has to be deterministic once a session owns its
  // resources, so the finalizer is disarmed rather than left to GC.
  private fileFinalizer: FileFinalizer | null = null;

  private boundElsewhereWarned: boolean = false;

  // Deferred support is per build, so the warning is per page, not per file.
  private static deferredUnsupportedWarned: boolean = false;

  /**
   * Creates the file. Call {@link RiveFile.init} to load it.
   *
   * @param params - The file and how to load it.
   * @example
   * ```ts
   * const file = new RiveFile({ src: "/vehicles.riv" });
   * await file.init();
   * const a = new Rive({ riveFile: file, canvas: canvasA, autoplay: true });
   * const b = new Rive({ riveFile: file, canvas: canvasB, autoplay: true });
   * ```
   */
  constructor(params: RiveFileParameters) {
    this.src = params.src;
    this.buffer = params.buffer;
    this.xr = !!params.xr;
    if (this.xr) RuntimeLoader.setXRCompatible(true);
    this.deferred = !!params.enableGPUCanvas || this.xr;

    if (params.assetLoader) this.assetLoader = params.assetLoader;
    this.enableRiveAssetCDN =
      typeof params.enableRiveAssetCDN == "boolean"
        ? params.enableRiveAssetCDN
        : true;
    this.deferDecoding = !!params.deferDecoding;
    this.cloud = params.cloud && cloudOptions(params.cloud);
    this.runtimeExtensionGrants = copyRuntimeExtensionGrants(
      params.runtimeExtensionGrants,
    );
    this.enablePerfMarks = !!params.enablePerfMarks;
    if (this.enablePerfMarks) RuntimeLoader.enablePerfMarks = true;

    // New event management system
    this.eventManager = new EventManager();
    if (params.onLoad) this.on(EventType.Load, params.onLoad);
    if (params.onLoadError) this.on(EventType.LoadError, params.onLoadError);
  }

  private releaseFile() {
    // Release here rather than leaving it to the finalization registry. The
    // native file frees GL-backed resources when its last reference goes, and
    // callers reach this with the renderer's context current; a finalizer runs
    // with none, so those deletes would silently do nothing.
    this.fileFinalizer?.release();
    this.file?.unref();
    this.fileFinalizer = null;
    this.file = null;
  }

  private releaseSession() {
    // Known limitation: cleanup() on a file an instance is still drawing
    // deletes the session under it. A RiveFile's creator holds no reference of
    // its own, so their cleanup() can take the count to zero.
    this.session?.delete();
    this.session = null;
  }

  private releaseBindableArtboards() {
    this.bindableArtboards.forEach((bindableArtboard) =>
      bindableArtboard.destroy(),
    );
  }

  private async initData() {
    if (this.src && !this.buffer) {
      try {
        this.buffer = await loadRiveFile(this.src);
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
        throw new RiveError(RiveFile.fileLoadErrorMessage);
      }
    }
    if (this.destroyed) {
      return;
    }
    if (this.deferred && this.session === null) {
      this.session = RiveFile.makeDeferredSession(this.runtime);
      // Before the import, so the file's scripts find a headset.
      if (this.xr) {
        this.session?.enableXR?.();
      }
    }
    let loader;
    if (this.assetLoader) {
      // The session reaches out of band assets through here: a resource made
      // by any other factory is dropped when this file draws.
      const loaderWrapper = new CustomFileAssetLoaderWrapper(
        this.runtime,
        this.assetLoader,
        this.session,
      );
      loader = loaderWrapper.assetLoader;
    }
    // Load the Rive file
    if (this.enablePerfMarks) performance.mark('rive:file-load:start');
    let ffiGrantSetId = 0;
    if (this.runtimeExtensionGrants && this.runtimeExtensionGrants.length > 0) {
      ffiGrantSetId =
        this.runtime.riveScripting?.createGrantSet(this.runtimeExtensionGrants) ??
        0;
    }
    try {
      this.file = await this.runtime.load(
        new Uint8Array(this.buffer),
        loader,
        this.enableRiveAssetCDN,
        this.session,
        this.deferDecoding,
        RuntimeLoader.addFileCloud(this.runtime, this.cloud ?? null),
        ffiGrantSetId,
      );
    } catch (error) {
      // The finalizer that would reclaim the session is only registered once
      // the import succeeds, so a failed load has to release it here.
      this.releaseSession();
      throw error;
    } finally {
      // The file holds its own reference.
      if (ffiGrantSetId !== 0) {
        this.runtime.riveScripting?.releaseGrantSet(ffiGrantSetId);
      }
    }
    if (this.enablePerfMarks) {
      performance.mark('rive:file-load:end');
      performance.measure('rive:file-load', 'rive:file-load:start', 'rive:file-load:end');
    }
    if (this.destroyed) {
      this.releaseFile();
      this.releaseSession();
      return;
    }
    if (this.file === null) {
      // A malformed file resolves to null rather than rejecting. Release the
      // session now: a finalizer for a file that does not exist would keep it
      // alive until GC, or for as long as the caller holds the failed RiveFile.
      this.releaseSession();
      this.fireLoadError(RiveFile.fileLoadErrorMessage);
      return;
    }
    // The finalizer carries the session too: a RiveFile that becomes
    // unreachable without cleanup() would otherwise unref its file on GC and
    // strand the session, which nothing else reclaims.
    const fileFinalizer = new FileFinalizer(this.file, this.session);
    this.fileFinalizer = fileFinalizer;
    finalizationRegistry.register(this, fileFinalizer);

    this.eventManager.fire({
      type: EventType.Load,
      data: this,
    });
  }

  private async loadRiveFileBytes(): Promise<ArrayBuffer> {
    if (this.enablePerfMarks) performance.mark('rive:fetch-riv:start');
    const bufferPromise: Promise<ArrayBuffer> = this.src
      ? loadRiveFile(this.src)
      : Promise.resolve(this.buffer);
    if (this.enablePerfMarks && this.src) {
      bufferPromise.then(() => {
        performance.mark('rive:fetch-riv:end');
        performance.measure('rive:fetch-riv', 'rive:fetch-riv:start', 'rive:fetch-riv:end');
      })
    }
    return bufferPromise;
  }

  private async loadRuntime(): Promise<rc.RiveCanvas> {
    if (this.enablePerfMarks) performance.mark('rive:await-wasm:start');
    const runtimePromise = RuntimeLoader.awaitInstance();
    if (this.enablePerfMarks) {
      runtimePromise.then(() => {
        performance.mark('rive:await-wasm:end');
        performance.measure('rive:await-wasm', 'rive:await-wasm:start', 'rive:await-wasm:end');
      })
    }
    return runtimePromise;
  }

  /**
   * Fetches and imports the file. Resolves once it's loaded.
   *
   * @throws If there's no `src` or `buffer`, or the file fails to load, after
   *   firing {@link EventType.LoadError}.
   */
  public async init() {
    // If no source file url specified, it's a bust
    if (!this.src && !this.buffer) {
      this.fireLoadError(RiveFile.missingErrorMessage);
      return;
    }

    try {
      // Kick off the .riv file fetch and WASM module init simultaneously —
      // they have no dependency on each other so both can be in-flight at once.
     const [bufferResolved, runtimeResolved] = await Promise.all([this.loadRiveFileBytes(), this.loadRuntime()]);

      if (this.destroyed) {
        return;
      }
      // .riv file buffer and WASM runtime instance
      this.buffer = bufferResolved;
      this.runtime = runtimeResolved;

      if (this.enablePerfMarks) performance.mark('rive:init-data:start');
      await this.initData();
      if (this.enablePerfMarks) {
        performance.mark('rive:init-data:end');
        performance.measure('rive:init-data', 'rive:init-data:start', 'rive:init-data:end');
      }
    } catch (error) {
      this.fireLoadError(
        error instanceof Error ? error.message : RiveFile.fileLoadErrorMessage,
      );
    }
  }

  private fireLoadError(message: string): void {
    this.eventManager.fire({
      type: EventType.LoadError,
      data: message,
    });

    throw new RiveError(message);
  }

  /**
   * Subscribes to an event type.
   *
   * @param type - The type of event to subscribe to.
   * @param callback - Called each time the event occurs.
   */
  public on(type: EventType, callback: EventCallback) {
    this.eventManager.add({
      type: type,
      callback: callback,
    });
  }

  /**
   * Unsubscribes a callback from an event type.
   *
   * @param type - The type of event to unsubscribe from.
   * @param callback - The callback to unsubscribe.
   */
  public off(type: EventType, callback: EventCallback) {
    this.eventManager.remove({
      type: type,
      callback: callback,
    });
  }

  /**
   * Releases the file, its bindable artboards and its event subscriptions.
   * Call it when you're done with the file, after cleaning up every
   * {@link Rive} instance that uses it: each holds a reference to the file
   * until then, and this call drops one of them.
   */
  public cleanup() {
    this.referenceCount -= 1;
    if (this.referenceCount <= 0) {
      this.removeAllRiveEventListeners();
      this.releaseFile();
      this.releaseBindableArtboards();
      // Everything imported through the session is gone; the session can go.
      this.releaseSession();
      this.destroyed = true;
    }
  }

  // Deferred is only compiled into some runtime builds, so feature detect it
  // and degrade to an immediate import rather than failing the load.
  private static makeDeferredSession(
    runtime: rc.RiveCanvas,
  ): rc.DeferredSession | null {
    const session = runtime.makeDeferredSession?.() ?? null;
    if (session === null && !RiveFile.deferredUnsupportedWarned) {
      RiveFile.deferredUnsupportedWarned = true;
      console.warn(
        "Rive: `enableGPUCanvas: true` was ignored because this runtime build has no GPU Canvas support; importing in immediate mode. Use a @rive-app/webgl2 or @rive-app/canvas build with deferred rendering compiled in.",
      );
    }
    return session;
  }

  /**
   * @internal The deferred session this file imported through, or null if it
   * was imported in immediate mode.
   */
  public get deferredSession(): rc.DeferredSession | null {
    return this.session;
  }

  /**
   * @internal Whether deferred was asked for, even when this build could not
   * honor it and imported immediate.
   */
  public get deferredRequested(): boolean {
    return this.deferred;
  }

  /** @internal The session of a file imported with `xr`, for its XR driver. */
  public get xrSession(): rc.DeferredSession | null {
    return this.xr ? this.session : null;
  }

  /**
   * @internal Whether this file's session has ever been attached to a renderer.
   * Attaching is once per session, so a claimed file re-imports for the next
   * instance even after the renderer it was bound to is gone.
   */
  public get sessionClaimed(): boolean {
    return this._sessionClaimed;
  }

  /**
   * @internal Marks this file's session as spent. There is no matching release:
   * a session that has been attached can never replay for another renderer.
   */
  public claimSession(): void {
    this._sessionClaimed = true;
  }

  /**
   * @internal One warning per file however many instances collide on it.
   */
  public warnBoundElsewhereOnce(): void {
    if (this.boundElsewhereWarned) {
      return;
    }
    this.boundElsewhereWarned = true;
    console.warn(
      "Rive: this deferred RiveFile is already bound to another Rive instance's canvas, and a deferred session cannot span canvases. Re-importing the file for this instance (an extra parse of the retained buffer, no extra network request).",
    );
  }

  /**
   * @internal Re-imports this file from its retained buffer into a mode of its
   * own. The copy is owned by whoever asked for it and never joins this file's
   * reference count.
   */
  public async reimport(deferred: boolean): Promise<RiveFile> {
    const copy = new RiveFile({
      buffer: this.buffer,
      assetLoader: this.assetLoader,
      enableRiveAssetCDN: this.enableRiveAssetCDN,
      deferDecoding: this.deferDecoding,
      cloud: this.cloud,
      runtimeExtensionGrants: this.runtimeExtensionGrants,
      enablePerfMarks: this.enablePerfMarks,
      enableGPUCanvas: deferred,
      xr: deferred && this.xr,
    });
    await copy.init();
    return copy;
  }

  /**
   * Unsubscribes every callback from an event type, or from all types.
   *
   * @param type - The type of event to unsubscribe from. Leave out for all
   *   types.
   */
  public removeAllRiveEventListeners(type?: EventType) {
    this.eventManager.removeAll(type);
  }

  /** @internal The native file, counting a new reference to it. */
  public getInstance(): rc.File {
    if (this.file !== null) {
      this.referenceCount += 1;
      return this.file;
    }
  }

  /** @internal Cleans up the file once nothing references it. */
  public destroyIfUnused() {
    if (this.referenceCount <= 0) {
      this.cleanup();
    }
  }

  private createBindableArtboard(
    nativeBindableArtboard: rc.BindableArtboard,
  ): BindableArtboard | null {
    if (nativeBindableArtboard != null) {
      const bindableArtboard = new BindableArtboard(nativeBindableArtboard);
      createFinalization(bindableArtboard, bindableArtboard.nativeArtboard);
      this.bindableArtboards.push(bindableArtboard);
      return bindableArtboard;
    }
    return null;
  }

  /**
   * An artboard of the file, for binding to an artboard property.
   *
   * @param name - The name of the artboard.
   * @returns The artboard, if the file has one with that name.
   * @deprecated Use {@link RiveFile.getBindableArtboard} instead, for better
   *   stability and memory management.
   */
  public getArtboard(name: string): Artboard | null {
    const nativeArtboard = this.file.artboardByName(name);
    if (nativeArtboard != null) {
      return new Artboard(nativeArtboard, this);
    }
  }

  /**
   * An artboard of the file, for binding to an artboard property.
   *
   * @param name - The name of the artboard.
   * @returns The artboard, or `null` if the file has no artboard with that
   *   name.
   */
  public getBindableArtboard(name: string): BindableArtboard | null {
    const nativeArtboard = this.file.bindableArtboardByName(name);
    return this.createBindableArtboard(nativeArtboard);
  }

  /** The file's default artboard, for binding to an artboard property. */
  public getDefaultBindableArtboard(): BindableArtboard | null {
    const nativeArtboard = this.file.bindableArtboardDefault();
    return this.createBindableArtboard(nativeArtboard);
  }

  /** @internal Wraps a native artboard for binding. */
  public internalBindableArtboardFromArtboard(
    artboard: rc.Artboard,
  ): BindableArtboard | null {
    const nativeBindableArtboard =
      this.file.internalBindableArtboardFromArtboard(artboard);
    return this.createBindableArtboard(nativeBindableArtboard);
  }

  /**
   * A view model of the file, by name.
   *
   * @param name - The name of the view model.
   * @returns The view model, or `null` if the file has none with that name.
   */
  public viewModelByName(name: string): ViewModel | null {
    const viewModel = this.file.viewModelByName(name);
    if (viewModel !== null) {
      return new ViewModel(viewModel);
    }
    return null;
  }

  /** The names of the file's global view models, in file order. */
  public globalViewModelNames(): string[] {
    return this.file.globalViewModelNames();
  }
}

/** Loads a Rive file and plays one of its artboards on a canvas. */
export class Rive {
  // Canvas in which to render the artboard
  private readonly canvas: HTMLCanvasElement | OffscreenCanvas;

  // A url to a Rive file; may be undefined if a buffer is specified
  private src: string;

  // Raw Rive file data; may be undefined if a src is specified
  private buffer: ArrayBuffer;

  // The layout for rendering in the canvas
  private _layout: Layout;

  // The runtime renderer
  private renderer: rc.WrappedRenderer;

  // Tracks if a Rive file is loaded
  private loaded = false;

  // Tracks if a Rive file is destroyed
  private destroyed = false;

  // Reference of an object that handles any observers for the animation
  private _observed: ObservedObject | null = null;

  /**
   * Tracks if a Rive file is loaded; we need this in addition to loaded as some
   * commands (e.g. contents) can be called as soon as the file is loaded.
   * However, playback commands need to be queued and run in order once initial
   * animations and autoplay has been sorted out. This applies to play, pause,
   * and start.
   */
  private readyForPlaying = false;

  // Wasm runtime
  private runtime: rc.RiveCanvas;

  // Deferred rendering was requested for this instance. The file it renders
  // has the final say, since a file's mode is fixed at import.
  private deferredRenderer: boolean = false;
  private xr: boolean = false;
  private _xrDriver: XRDriver | null = null;
  private _xrPointer: XRPanelPointer | null = null;
  // Set for the one draw that starts or follows the end of an XR session.
  private _xrSessionChanged: boolean = false;

  // Whether a deferred instance may hand its canvas to the replay worker.
  private useReplayWorker: boolean = true;

  // Decides the context attributes on every init(); cleared if the renderer can't inkbleed.
  private _inkbleedCapable = false;
  private _inkbleed = false;
  private static inkbleedUnsupportedWarned = false;
  private static replayContextLostWarned = false;
  private static inkbleedNotCapableWarned = false;

  // Whether this instance imported the file in `riveFile` (true) or the caller
  // supplied it (false). Only a file we imported may be released without a
  // matching getInstance(): a caller's file is theirs however this init ends.
  private ownsRiveFile: boolean = false;

  // Runtime artboard
  private artboard: rc.Artboard | null = null;

  // place to clear up pointer/touch event listeners
  private eventCleanup: VoidCallback | null = null;

  // Manages keyboard and DOM-focus interactions for the canvas.
  private _keyboardInteractions: KeyboardInteractions | null = null;

  // Polls game controllers and forwards input to the first playing state machine.
  private _gamepadInteractions: GamepadInteractions | null = null;

  // Runtime file
  private file: rc.File;

  // Rive file instance
  private riveFile: RiveFile;

  // Holds event listeners
  private eventManager: EventManager;

  // Manages the loading task queue
  private taskQueue: TaskQueueManager;

  // Animator: manages animations and state machines
  private animator: Animator;

  // AssetLoadCallback: allows customizing asset loading for images and fonts.
  private assetLoader: AssetLoadCallback;

  // Error message for missing source or buffer
  private static readonly missingErrorMessage: string =
    "Rive source file or data buffer required";

  // Error message for removed rive file
  private static readonly cleanupErrorMessage: string =
    "Attempt to use file after calling cleanup.";

  /**
   * The deprecation warnings to silence, by {@link DeprecationId}. Each
   * warning prints the id that silences it, so you can copy it out of the
   * console. Assigning replaces the whole list. There's no option to silence
   * everything.
   *
   * @example
   * ```ts
   * Rive.suppressDeprecationWarnings = ["rive-events", "text-runs"];
   * ```
   */
  public static get suppressDeprecationWarnings(): readonly DeprecationId[] {
    return Object.freeze(Array.from(suppressedDeprecations));
  }

  public static set suppressDeprecationWarnings(ids: readonly DeprecationId[]) {
    setSuppressedDeprecations(ids);
  }

  private shouldDisableRiveListeners = false;

  private shouldDisableGamepad = false;

  private _gamepadOptions: RiveGamepadOptions = {
    requireFocus: false,
  };

  private automaticallyHandleEvents = false;

  private dispatchPointerExit = true;

  // Allow all pointers to be passed to the runtime
  private enableMultiTouch = false;

  private enablePointerLock = true;

  // Allow the runtime to automatically load assets hosted in Rive's runtime.
  private enableRiveAssetCDN = true;

  // Forwarded to the file this instance imports itself.
  private deferDecoding = false;
  private cloud?: CloudOptions;
  private runtimeExtensionGrants?: (string | RiveRuntimeExtensionGrant)[];

  private semanticsMode: SemanticMode = SemanticMode.Disabled;

  private semanticsOptions: RiveSemanticsOptions = {
    riveCanvasLabel: "Rive animation",
  };

  /** True when this instance may drain semantics and render the overlay. */
  private _semanticsActive = false;

  // Keep a local value of the set volume to update it asynchronously
  private _volume = 1;

  // Keep a local value of the set width to update it asynchronously
  private _artboardWidth: number | undefined = undefined;

  // Keep a local value of the set height to update it asynchronously
  private _artboardHeight: number | undefined = undefined;

  // Keep a local value of the device pixel ratio used in rendering and canvas/artboard resizing
  private _devicePixelRatioUsed = 1;

  // The canvas size the renderer shrank the canvas to, and by how much.
  private _sizeLimitedCanvas: {
    width: number;
    height: number;
    scale: number;
  } | null = null;

  // Canvas pixels per CSS pixel: the device pixel ratio, times the renderer's
  // shrink while the canvas keeps the size it was shrunk to.
  private get canvasPixelRatio(): number {
    const limited = this._sizeLimitedCanvas;
    const scale =
      limited &&
      limited.width === this.canvas?.width &&
      limited.height === this.canvas?.height
        ? limited.scale
        : 1;
    return this._devicePixelRatioUsed * scale;
  }

  // Whether the canvas element's size is 0
  private _hasZeroSize = false;

  // Whether a draw operation needs to be forced
  private _needsRedraw = false;

  // Canvas width and height. Values are lazily updated so they might
  // not be in sync with current canvas size.
  private _currentCanvasWidth = 0;
  private _currentCanvasHeight = 0;

  // Audio event listener
  private _audioEventListener: EventListener | null = null;

  // draw method bound to the class
  private _boundDraw: (t: number) => void | null = null;

  // Page visibility handler — prevents state machine advancing / rAF from being invoked with large time delta
  // when the browser tab is switched back to after being hidden.
  private _pageVisibilityHandler: (() => void) | null = null;
  // True only when the page visibility handler itself cancelled an active frame.
  // Set by stopRendering(), cleared by startRendering(). Prevents the
  // visibilitychange handler from restarting a rendering loop the caller intentionally stopped.
  private _explicitlyStoppedRendering = false;

  private _enableSettling = false;
  // Bumped by every wake. draw() compares it to its frame-start value and
  // doesn't settle if a wake happened mid-frame (e.g. from a callback), since
  // that change wasn't advanced.
  private _wakeGeneration = 0;
  // Registered on bound view model instances so their writes restart this instance's loop.
  private readonly _wakeFromViewModel = () => this.wake();

  // Asset changes have no owning instance, so they wake every settled one;
  // a frame running now sees assetGeneration move.
  private static wakeSettledInstances = () => {
    assetGeneration++;
    // Waking removes the instance from the set.
    Array.from(settledInstances).forEach((rive) => rive.wake());
  };

  private _viewModelInstance: ViewModelInstance | null = null;
  // User-provided global view model instances, keyed by their global view
  // model's name. Globals not present here are still driven by the default
  // instances the runtime seeds; the getter only surfaces instances the user
  // has explicitly set.
  private _globalViewModelInstances: Map<string, ViewModelInstance> = new Map();
  private _dataEnums: DataEnum[] | null = null;

  private _tabIndex: number | null = null;
  private _prevHasFocus = false;
  private _prevWantsTextInputSession = false;
  // Pointer-down defers the proxy focus: mousedown's default would refocus the canvas and
  // touchstart isn't user activation; pointer-up focuses it.
  private _inPointerDownDrain = false;
  private _focusOptions: RiveFocusOptions = {
    allowFocusInterrupt: false,
  };

  // Tracks the semantic tree for the given graphic
  private _semanticTree: SemanticTreeModel | null = null;
  private _accessibilityOverlay: AccessibilityOverlay | null = null;
  /**
   * True when an input to the accessibility overlay's artboard→canvas transform
   * (layout fit/alignment/bounds, devicePixelRatio, or layout scale) has changed
   * and the matrix must be recomputed on the next overlay update. Avoids calling
   * computeAlignment every frame when only the semantic tree changed.
   */
  private _overlayTransformDirty = true;
  // Module-level counter for unique instance IDs for semantic overlay containers
  private readonly _instanceId = `${nextRiveInstanceId++}`;

  private drawOptimization: DrawOptimizationOptions =
    DrawOptimizationOptions.DrawOnChanged;

  // When true, emits performance.mark/measure entries for load and render.
  private enablePerfMarks: boolean = false;

  /** @internal How long each frame of the last second took, for profiling. */
  public durations: number[] = [];
  /** @internal When each frame of the last second ended, for profiling. */
  public frameTimes: number[] = [];
  /** @internal Frames drawn since this instance was created. */
  public frameCount = 0;
  /**
   * Whether touch drags on the canvas still scroll the page. Set from
   * {@link RiveParameters.isTouchScrollEnabled}.
   */
  public isTouchScrollEnabled = false;

  /**
   * Starts loading the file and draws it on the canvas once loaded.
   *
   * @param params - The file, canvas and playback options.
   * @example
   * ```ts
   * const rive = new Rive({
   *   src: "/vehicles.riv",
   *   canvas: document.getElementById("canvas") as HTMLCanvasElement,
   *   autoplay: true,
   *   autoBind: true,
   *   onLoad: () => rive.resizeDrawingSurfaceToCanvas(),
   * });
   * ```
   */
  constructor(params: RiveParameters) {
    this._boundDraw = this.draw.bind(this);
    if (typeof document !== 'undefined') {
      this._pageVisibilityHandler = this._onPageVisibilityChange.bind(this);
      document.addEventListener('visibilitychange', this._pageVisibilityHandler);
    }
    this.canvas = params.canvas;
    if (params.canvas.constructor === HTMLCanvasElement) {
      this._observed = observers.add(
        this.canvas as HTMLCanvasElement,
        this.onCanvasResize,
      );
    }
    this._currentCanvasWidth = this.canvas.width;
    this._currentCanvasHeight = this.canvas.height;
    this.src = params.src;
    this.buffer = params.buffer;
    this.riveFile = params.riveFile;
    this.layout = params.layout ?? new Layout();
    this.shouldDisableRiveListeners = !!params.shouldDisableRiveListeners;
    this.shouldDisableGamepad = !!params.shouldDisableGamepad;
    this._gamepadOptions = params.gamepadOptions ?? this._gamepadOptions;
    this.isTouchScrollEnabled = !!params.isTouchScrollEnabled;
    if (params.automaticallyHandleEvents) {
      warnOnce(
        DeprecationKeys.riveEvents,
        "The `automaticallyHandleEvents` parameter is deprecated. " +
          riveEventsDeprecationWarning,
      );
    }
    this.automaticallyHandleEvents = !!params.automaticallyHandleEvents;
    this.dispatchPointerExit =
      params.dispatchPointerExit === false
        ? params.dispatchPointerExit
        : this.dispatchPointerExit;
    this.enableMultiTouch = !!params.enableMultiTouch;
    this.enablePointerLock = params.enablePointerLock !== false;
    this.drawOptimization = params.drawingOptions ?? this.drawOptimization;
    this._enableSettling = !!params.enableSettling;
    if (this._enableSettling) {
      settlingEnabledInstanceCount++;
    }
    this.enableRiveAssetCDN =
      params.enableRiveAssetCDN === undefined
        ? true
        : params.enableRiveAssetCDN;
    this.deferDecoding = !!params.deferDecoding;
    this.cloud = params.cloud && cloudOptions(params.cloud);
    this.runtimeExtensionGrants = copyRuntimeExtensionGrants(
      params.runtimeExtensionGrants,
    );
    this.enablePerfMarks = !!params.enablePerfMarks;
    if (this.enablePerfMarks) RuntimeLoader.enablePerfMarks = true;
    this._focusOptions = params.focusOptions ?? this._focusOptions;
    this._tabIndex = params.tabIndex ?? null;
    this.xr = !!params.xr;
    if (this.xr) RuntimeLoader.setXRCompatible(true);
    this.deferredRenderer = !!params.enableGPUCanvas || this.xr;
    this.useReplayWorker = (params.useReplayWorker ?? true) && !this.xr;
    this._inkbleedCapable = !!params.enableInkbleed;
    this._inkbleed = this._inkbleedCapable;

    // New event management system
    this.eventManager = new EventManager();
    if (params.onLoad) this.on(EventType.Load, params.onLoad);
    if (params.onLoadError) this.on(EventType.LoadError, params.onLoadError);
    if (params.onPlay) this.on(EventType.Play, params.onPlay);
    if (params.onPause) this.on(EventType.Pause, params.onPause);
    if (params.onStop) this.on(EventType.Stop, params.onStop);
    if (params.onLoop) this.on(EventType.Loop, params.onLoop);
    if (params.onStateChange)
      this.on(EventType.StateChange, params.onStateChange);
    if (params.onAdvance) this.on(EventType.Advance, params.onAdvance);

    /**
     * @deprecated Use camelCase'd versions instead.
     */
    if (params.onload && !params.onLoad) this.on(EventType.Load, params.onload);
    if (params.onloaderror && !params.onLoadError)
      this.on(EventType.LoadError, params.onloaderror);
    if (params.onplay && !params.onPlay) this.on(EventType.Play, params.onplay);
    if (params.onpause && !params.onPause)
      this.on(EventType.Pause, params.onpause);
    if (params.onstop && !params.onStop) this.on(EventType.Stop, params.onstop);
    if (params.onloop && !params.onLoop) this.on(EventType.Loop, params.onloop);
    if (params.onstatechange && !params.onStateChange)
      this.on(EventType.StateChange, params.onstatechange);

    /**
     * Asset loading
     */
    if (params.assetLoader) this.assetLoader = params.assetLoader;

    // Hook up the task queue
    this.taskQueue = new TaskQueueManager(this.eventManager);

    this.init({
      src: this.src,
      buffer: this.buffer,
      riveFile: this.riveFile,
      autoplay: params.autoplay,
      autoBind: params.autoBind,
      stateMachine: params.stateMachine,
      animations: params.animations,
      stateMachines: params.stateMachines,
      artboard: params.artboard,
      useOffscreenRenderer: params.useOffscreenRenderer,
      tabIndex: params.tabIndex,
      semanticsMode: params.semanticsMode,
      semanticsOptions: params.semanticsOptions,
      enableGPUCanvas: this.deferredRenderer,
    });
  }

  /** The number of view models in the file. */
  public get viewModelCount(): number {
    return this.file.viewModelCount();
  }

  /**
   * Creates a Rive instance from options.
   *
   * @deprecated Use `new Rive(params)` instead.
   */
  public static new(params: RiveParameters): Rive {
    warnOnce(
      DeprecationKeys.legacyConstructors,
      "This function is deprecated: please use `new Rive({})` instead",
    );
    return new Rive(params);
  }

  /**
   * Turns on semantics and the accessibility overlay for this instance. Safe
   * to call more than once, before or after load. Use it for an accessibility
   * toggle in your app when the instance was created with the default
   * {@link SemanticMode.Disabled}.
   *
   * @experimental
   */
  public enableSemantics(): void {
    this.wake();
    this.semanticsMode = SemanticMode.Enabled;
    this.activateSemantics();
  }

  private activateSemantics(): void {
    if (this._semanticsActive || this.semanticsMode === SemanticMode.Disabled) {
      return;
    }
    this._semanticsActive = true;
    this.syncSemanticsOnStateMachines();
  }

  private syncSemanticsOnStateMachines(): void {
    if (!this._semanticsActive || !this.animator) {
      return;
    }
    for (const stateMachine of this.animator.stateMachines) {
      stateMachine.enableSemantics();
    }
  }

  /**
   * Tears down the semantic tree and accessibility overlay. The overlay captures the
   * active state machine in its action closures, so it must not outlive the
   * instances it points at (reset/load delete them)
   */
  private cleanupSemantics(): void {
    this._semanticTree = null;
    if (this._accessibilityOverlay) {
      this._accessibilityOverlay.destroy();
      this._accessibilityOverlay = null;
    }
  }

  // Event handler for when audio context becomes available
  private onSystemAudioChanged() {
    this.volume = this._volume;
  }

  private onCanvasResize = (hasZeroSize: boolean) => {
    const toggledDisplay = this._hasZeroSize !== hasZeroSize;
    this._hasZeroSize = hasZeroSize;
    if (!hasZeroSize) {
      if (toggledDisplay) {
        this.resizeDrawingSurfaceToCanvas();
      }
    } else if (!this._layout.maxX || !this._layout.maxY) {
      this.resizeToCanvas();
    }
  };

  // Initializes the Rive object either from constructor or load()
  private init({
    src,
    buffer,
    riveFile,
    stateMachine,
    animations,
    stateMachines,
    artboard,
    autoplay = false,
    useOffscreenRenderer = false,
    autoBind = false,
    tabIndex,
    semanticsMode,
    semanticsOptions,
    enableGPUCanvas,
  }: RiveLoadParameters): void {
    if (this.destroyed) {
      return;
    }
    // Validated before any state changes, so a call with no source leaves a
    // running instance untouched.
    if (!src && !buffer && !riveFile) {
      throw new RiveError(Rive.missingErrorMessage);
    }
    // Reload releases the outgoing file in the same order cleanup() uses:
    // artboard, then the renderer's session, then the file. The artboard goes
    // first because it holds an rcp<File> and its resources came from the
    // session about to be released. stop() has already deleted the animation
    // and state machine instances; reload deliberately skips cleanupInstances(),
    // which would also drop the event listeners load() keeps in place.
    if (this.artboard) {
      // Free GPU-backed resources with their own context current. No-op on
      // the canvas2d build.
      this.renderer?.bindContext?.();
      this.animator?.stop();
      this.artboard.delete();
      this.artboard = null;
    }
    // Detach before the session is deleted: the handle dies with it.
    if (this.renderer) {
      this.renderer.detachSession?.();
    }
    this.releaseCurrentRiveFile(/* isTeardown */ false);
    this.src = src;
    this.buffer = buffer;
    this.riveFile = riveFile;
    // initData flips this if it ends up importing the file itself.
    this.ownsRiveFile = false;
    // Sticky across reloads so a constructor-set flag survives; an explicit
    // `false` still turns it off.
    this.deferredRenderer = enableGPUCanvas ?? this.deferredRenderer;
    this._tabIndex = tabIndex ?? null;
    this.semanticsMode = semanticsMode ?? SemanticMode.Disabled;
    this.semanticsOptions = semanticsOptions ?? this.semanticsOptions;

    // Names of the animations and state machines that should be initialized
    const { startingAnimationNames, startingStateMachineNames } =
      resolveStartingPlayback({
        stateMachine,
        animations,
        stateMachines,
      });

    // Ensure loaded is marked as false if loading new file
    this.loaded = false;
    this.readyForPlaying = false;
    this.lastRenderTime = 0;

    // Ensure the runtime is loaded. On WebGPU, also wait for a device, which
    // is replaced asynchronously after the last one was lost; a failure
    // surfaces when the renderer is made.
    RuntimeLoader.awaitInstance()
      .then((runtime) =>
        runtime.initWebGPU
          ? runtime.initWebGPU().then(
              () => runtime,
              () => runtime,
            )
          : runtime,
      )
      .then((runtime) => {
        if (this.destroyed) {
          return;
        }
        this.runtime = runtime;
        runtime.onAssetChange = Rive.wakeSettledInstances;

        this.removeRiveListeners();
        // load() reinitializes without cleanupInstances(); drop any stale overlay
        // bound to the previous file's state machines (no-op on first construct).
        this.cleanupSemantics();
        this.deleteRiveRenderer();

        // Read before making the renderer: a WebGPU canvas with no size comes
        // back from it 1x1.
        const unsized = !(this.canvas.width || this.canvas.height);

        // Get the canvas where you want to render the animation and create a renderer
        if (this.enablePerfMarks) performance.mark('rive:make-renderer:start');
        try {
          // Always immediate at creation; a deferred file attaches its session
          // to this renderer once the file has loaded.
          this.renderer = this.runtime.makeRenderer(
            this.canvas,
            useOffscreenRenderer,
            {
              inkbleed: this._inkbleedCapable,
              xr: this.xr,
              // An immediate file would only re-import for the worker.
              replayWorker:
                this.deferredRenderer &&
                (this.riveFile?.deferredRequested ?? true) &&
                this.useReplayWorker,
              onCanvasSizeLimited: (width: number, height: number) =>
                this.followRendererResize(width, height),
              // Draws notice a restored context, so one has to be scheduled.
              onContextRestored: () => {
                this.removeFromSettledInstances();
                if (!this._explicitlyStoppedRendering) {
                  this.scheduleRendering();
                }
              },
            },
          );
          if (!this.renderer) {
            throw new Error("Renderer is null, cannot render Rive on the canvas.");
          }
        } catch (e) {
          console.error(e);
          throw new RiveError(
            this.runtime.initWebGPU
              ? "Unable to create the renderer, your environment may not support WebGPU. Try the @rive-app/webgl2 runtime as an alternative."
              : "Unable to create the renderer, your environment may not support WebGL. Try the @rive-app/canvas runtime as an alternative.",
          );
        }
        if (this._inkbleedCapable) {
          this.applyInkbleed();
        }
        if (this.enablePerfMarks) {
          performance.mark('rive:make-renderer:end');
          performance.measure('rive:make-renderer', 'rive:make-renderer:start', 'rive:make-renderer:end');
        }

        // Initial size adjustment based on devicePixelRatio if no width/height are
        // specified explicitly
        if (unsized) {
          this.resizeDrawingSurfaceToCanvas();
        }

        // Load Rive data from a source uri or a data buffer
        this.initData(
          artboard,
          startingAnimationNames,
          startingStateMachineNames,
          autoplay,
          autoBind,
        )
          .then((hasInitialized: boolean) => {
            if (hasInitialized) {
              return this.setupRiveListeners();
            }
          })
          .catch((e) => {
            // initData already catches RiveErrors for load issues like artboard/state machine initialization
            // failures, so just console error and catch here so we don't double-fire the LoadError event
            console.error(e);
          });
      })
      .catch((e: Error) => { // Catching errors from loading WASM
        this.eventManager.fire({ type: EventType.LoadError, data: e.message });
      });
  }

  /**
   * Attaches the pointer, keyboard and gamepad listeners that feed the
   * playing state machines, replacing any already attached. Playback calls
   * this for you.
   *
   * @param riveListenerOptions - Overrides for this setup. Pass
   *   `{ isTouchScrollEnabled: true }` to let touch drags on the canvas scroll
   *   the page; leave out to use {@link RiveParameters.isTouchScrollEnabled}.
   */
  public setupRiveListeners(
    riveListenerOptions?: SetupRiveListenersOptions,
  ): void {
    if (this.eventCleanup) {
      this.eventCleanup();
    }
    this.cleanupKeyboardInteractions();
    if (!this.shouldDisableRiveListeners) {
      const playingStateMachines = this.animator.stateMachines.filter((sm) => sm.playing);
      const activeStateMachines = playingStateMachines
        .filter((sm) => this.runtime.hasListeners(sm.instance))
        .map((sm) => sm.instance);
      let touchScrollEnabledOption = this.isTouchScrollEnabled;
      let dispatchPointerExit = this.dispatchPointerExit;
      let enableMultiTouch = this.enableMultiTouch;
      if (
        riveListenerOptions &&
        "isTouchScrollEnabled" in riveListenerOptions
      ) {
        touchScrollEnabledOption = riveListenerOptions.isTouchScrollEnabled;
      }
      this.eventCleanup = registerTouchInteractions({
        canvas: this.canvas,
        artboard: this.artboard,
        stateMachines: activeStateMachines,
        renderer: this.renderer,
        rive: this.runtime,
        fit: this._layout.runtimeFit(this.runtime),
        alignment: this._layout.runtimeAlignment(this.runtime),
        isTouchScrollEnabled: touchScrollEnabledOption,
        dispatchPointerExit: dispatchPointerExit,
        enableMultiTouch: enableMultiTouch,
        enablePointerLock: this.enablePointerLock,
        layoutScaleFactor: this._layout.layoutScaleFactor,
        advanceAndDrain: this.advanceAndDrainForPointer.bind(this),
        wake: this.wake.bind(this),
        summonKeyboard: this.summonKeyboardForGesture.bind(this),
        isTextProxyFocused: this.isEditingHostFocused,
      });

      this.ensureKeyboardInteractions();
      this.ensureGamepadInteractions();
    }
  }

  private isEditingHostFocused = (): boolean =>
    this._keyboardInteractions?.isEditingHostFocused() ?? false;

  // Assumes a single state machine drives focus.
  private get focusStateMachine(): StateMachine | undefined {
    return this.animator.stateMachines.find((sm) => sm.playing && sm.hasFocusNodes);
  }

  /**
   * Wire keyboard interactions when a playing state machine has focus nodes.
   * Called at listener setup and lazily each frame so late-bound bindable artboards work.
   */
  private ensureKeyboardInteractions(): void {
    if (
      this._keyboardInteractions ||
      this.shouldDisableRiveListeners ||
      typeof window === "undefined" ||
      !(this.canvas instanceof HTMLCanvasElement)
    ) {
      return;
    }

    const smWithFocusNodes = this.focusStateMachine;
    if (!smWithFocusNodes) {
      return;
    }

    const currentCanvasTabIndex = this.canvas.tabIndex;
    if (currentCanvasTabIndex === -1 || isNaN(currentCanvasTabIndex)) {
      this.canvas.tabIndex = (this._tabIndex !== null ? this._tabIndex : 0);
    }

    this._keyboardInteractions = new KeyboardInteractions({
      canvas: this.canvas as HTMLCanvasElement,
      stateMachine: smWithFocusNodes.instance,
      hasFocusNodes: true,
      getOverlayElement: () =>
        this._accessibilityOverlay?.getSemanticOverlayContainer() ?? null,
      onInput: () => this.wake(),
    });
  }

  /** Runs inside touchend/mouseup so focusing the proxy raises the mobile keyboard. */
  private summonKeyboardForGesture(): void {
    if (!this._keyboardInteractions) return;
    const activeSm = this.focusStateMachine;
    if (!activeSm) return;
    if (this.wantsTextInputSession(activeSm.focusState().expectsTextInput)) {
      this._keyboardInteractions.summonForPointer();
    }
  }

  /** expectsTextInput (not key listeners alone), and with semantics on a textField. */
  private wantsTextInputSession(expectsTextInput: boolean): boolean {
    if (!expectsTextInput) return false;
    const node = this._semanticTree?.focusedNode();
    return node === undefined || node.role === SemanticRole.textField;
  }

  private advanceAndDrainForPointer(
    elapsedTime: number,
    options?: { pointerDown?: boolean },
  ): void {
    this.wake();
    if (!options?.pointerDown) {
      this.advanceAndReportChanges(elapsedTime);
      return;
    }
    this._inPointerDownDrain = true;
    try {
      this.advanceAndReportChanges(elapsedTime);
    } finally {
      this._inPointerDownDrain = false;
    }
  }

  private cleanupKeyboardInteractions(): void {
    if (this._keyboardInteractions) {
      this._keyboardInteractions.cleanup();
      this._keyboardInteractions = null;
    }
    this._prevWantsTextInputSession = false;
    this._accessibilityOverlay?.releaseEditingHost(null, null);
  }

  // Survives play/pause/stop so the state machine only receives missed changes on resume.
  private ensureGamepadInteractions(): void {
    if (
      this._gamepadInteractions ||
      this.shouldDisableGamepad ||
      this.shouldDisableRiveListeners
    ) {
      return;
    }
    this._gamepadInteractions = new GamepadInteractions({
      requireFocus: !!this._gamepadOptions.requireFocus,
      isFocusWithin: this.isFocusWithinCanvas,
      onPadConnected: () => this.wake(),
    });
  }

  private cleanupGamepadInteractions(): void {
    this._gamepadInteractions?.dispose();
    this._gamepadInteractions = null;
  }

  private isFocusWithinCanvas = (): boolean => {
    if (typeof document === "undefined") {
      return false;
    }
    // Inside a shadow root, document.activeElement is the shadow host.
    const root =
      this.canvas instanceof HTMLCanvasElement ? this.canvas.getRootNode() : null;
    const active =
      (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot
        ? root.activeElement
        : null) ?? document.activeElement;
    if (!active) {
      return false;
    }
    // Canvas, overlay and the text input proxy.
    if (this._keyboardInteractions) {
      return this._keyboardInteractions.isInFocusDomain(active);
    }
    if (active === this.canvas) {
      return true;
    }
    const overlay =
      this._accessibilityOverlay?.getSemanticOverlayContainer() ?? null;
    return !!overlay && overlay.contains(active);
  };

  /**
   * Removes the listeners {@link Rive.setupRiveListeners} attached to the
   * canvas.
   */
  public removeRiveListeners(): void {
    if (this.eventCleanup) {
      this.eventCleanup();
      this.eventCleanup = null;
    }
    this.cleanupKeyboardInteractions();
  }

  /**
   * If the instance has audio and the system audio is not ready
   * we hook the instance to the audio manager
   */
  private initializeAudio() {
    // Initialize audio if needed
    if (audioManager.status == SystemAudioStatus.UNAVAILABLE) {
      if (
        this.file.hasAudio ||
        (this.artboard?.hasAudio && this._audioEventListener === null)
      ) {
        this._audioEventListener = {
          type: EventType.AudioStatusChange,
          callback: () => this.onSystemAudioChanged(),
        };
        audioManager.add(this._audioEventListener);
        audioManager.establishAudio();
      }
    }
  }

  private initArtboardSize() {
    if (!this.artboard) return;

    // Use preset values if they are not undefined
    this._artboardWidth = this.artboard.width =
      this._artboardWidth || this.artboard.width;
    this._artboardHeight = this.artboard.height =
      this._artboardHeight || this.artboard.height;
  }

  // Initializes runtime with Rive data and preps for playing.
  // Returns true for successful initialization.
  private async initData(
    artboardName: string,
    animationNames: string[],
    stateMachineNames: string[],
    autoplay: boolean,
    autoBind: boolean,
  ): Promise<boolean> {
    try {
      // A caller-supplied riveFile is theirs to release; one we import here is
      // ours, which matters if a deferred fallback replaces it below.
      this.ownsRiveFile = this.riveFile == null;
      if (this.ownsRiveFile) {
        const riveFile = new RiveFile({
          src: this.src,
          buffer: this.buffer,
          enableRiveAssetCDN: this.enableRiveAssetCDN,
          deferDecoding: this.deferDecoding,
          cloud: this.cloud,
          runtimeExtensionGrants: this.runtimeExtensionGrants,
          assetLoader: this.assetLoader,
          enablePerfMarks: this.enablePerfMarks,
          // The instance owns this file, so its flag is the file's flag.
          enableGPUCanvas: this.deferredRenderer,
          xr: this.xr,
        });
        this.riveFile = riveFile;
        await riveFile.init();
        if (this.destroyed) {
          // In the very unlikely scenario where the rive file created by this Rive is shared by
          // another rive file, we only want to destroy it if this file is the only owner.
          riveFile.destroyIfUnused();
          return false;
        }
      }
      // May replace this.riveFile with a re-import, so it runs before the
      // instance takes its reference. Skipped unless something deferred is in
      // play, so the default path stays synchronous through to the load event.
      if (
        this.riveFile.deferredSession !== null ||
        this.deferredRenderer ||
        this.renderer?.replaysOnWorker?.() === true
      ) {
        // Asked for when the runtime loaded, so the wait overlapped the fetch
        // and import.
        if (this.renderer?.replaysOnWorker?.() === true) {
          await RuntimeLoader.awaitReplayCaps();
        }
        if (!this.destroyed) {
          await this.resolveDeferredRendering();
        }
        if (this.destroyed) {
          // cleanup() ran during a re-import. Taking a reference now would
          // resurrect a file this instance is never going to draw. Only ours
          // to release — a caller-supplied file stays theirs.
          if (this.ownsRiveFile) {
            this.riveFile?.destroyIfUnused();
          }
          return false;
        }
      }
      this.file = this.riveFile.getInstance();
      // Initialize and draw frame
      this.initArtboard(
        artboardName,
        animationNames,
        stateMachineNames,
        autoplay,
        autoBind,
      );

      // Initialize the artboard size
      this.initArtboardSize();

      // Check for audio
      this.initializeAudio();

      if (this.semanticsMode === SemanticMode.Enabled) {
        this.activateSemantics();
      } else if (this._semanticsActive) {
        this.syncSemanticsOnStateMachines();
      }

      // Everything's set up, emit a load event
      try {
        this.loaded = true;
        this.eventManager.fire({
          type: EventType.Load,
          data: this.src ?? "buffer",
        });
      } catch (e) {
        // If any synchronous errors surface from the user-supplied onLoad callback,
        // this will console.error the error but will not invoke LoadError (onLoadError).
        // Notably, this will not interfere with Rive rendering
        console.error(e);
      }

      // Only initialize paused state machines after the load event has been fired
      // to allow users to initialize inputs and view models before the first advance
      this.animator.advanceIfPaused();

      // Flag ready for playback commands and clear the task queue; this order
      // is important or it may infinitely recurse
      this.readyForPlaying = true;
      this.taskQueue.process();

      this.drawFrame();

      return true;
    } catch (error) {
      // Invoke LoadError for errors with loading the configured Artboard + State Machine
      const msg = resolveErrorMessage(error);
      this.eventManager.fire({ type: EventType.LoadError, data: msg });
      return Promise.reject(msg);
    }
  }

  /**
   * Settles which rendering mode this Rive instance runs in. The file dictates: its rendering mode
   * is fixed at import, and an immediate renderer silently drops a deferred
   * file's resources. Every mismatch warns and degrades to something that
   * renders, so users shouldn't have a blank canvas. A fallback self-reimport replaces `this.riveFile`;
   * only a file this instance imported is released when that happens.
   */
  private async resolveDeferredRendering(): Promise<void> {
    const file = this.riveFile;
    const ownsFile = this.ownsRiveFile;
    const renderer = this.renderer;
    const session = file.deferredSession;
    // A canvas on the replay worker can only draw what a session records.
    const deferredOnly = renderer?.replaysOnWorker?.() === true;
    if (session === null) {
      if (deferredOnly) {
        console.warn(
          "Rive: this canvas draws on the replay worker, which only replays GPU Canvas files. Re-importing the file with `enableGPUCanvas: true` for this instance.",
        );
        const { attached } = await this.attachDeferredCopy(file, renderer);
        if (attached && ownsFile) {
          file.destroyIfUnused();
        }
        return;
      }
      // No second warning when the file asked for deferred and the build
      // could not honor it; the unsupported-build warning already fired, and
      // telling the user to set a flag they set would mislead.
      if (this.deferredRenderer && !file.deferredRequested) {
        console.warn(
          "Rive: `enableGPUCanvas: true` was ignored because this RiveFile was imported without it. The mode is fixed at import: construct the RiveFile with `enableGPUCanvas: true` to opt in.",
        );
      }
      return;
    }
    if (!this.deferredRenderer) {
      console.warn(
        "Rive: this RiveFile was imported with `enableGPUCanvas: true`, so this instance renders deferred even though `enableGPUCanvas` is false on the instance. An immediate renderer would drop the file's deferred resources and draw nothing.",
      );
    }
    const attachSession = renderer?.attachSession;
    if (typeof attachSession !== "function") {
      // Offscreen renderers share one context across canvases, which a session
      // cannot record for. An immediate copy of the file still renders.
      console.warn(
        "Rive: this renderer cannot replay a deferred session (`useOffscreenRenderer` is not supported with deferred rendering). Re-importing the file in immediate mode for this instance.",
      );
      const immediate = await file.reimport(false);
      if (this.destroyed) {
        // cleanup() ran while we were importing; nothing will use this copy.
        immediate.destroyIfUnused();
        return;
      }
      this.riveFile = immediate;
      this.ownsRiveFile = true;
      if (ownsFile) {
        // Nothing else can reach the deferred import we just walked away from.
        file.destroyIfUnused();
      }
      return;
    }
    // Never re-offered once claimed, even if that renderer is gone: the
    // resources the session's stream refers to died with it.
    if (!file.sessionClaimed && attachSession.call(renderer, session)) {
      file.claimSession();
      return;
    }
    // Bound to another instance. Re-import from the retained buffer into a
    // session of our own.
    file.warnBoundElsewhereOnce();
    const { copy, attached } = await this.attachDeferredCopy(file, renderer);
    if (attached || this.destroyed) {
      return;
    }
    if (deferredOnly) {
      console.warn(
        "Rive: could not attach the re-imported file's deferred session to this canvas, which draws on the replay worker and has no immediate fallback.",
      );
      return;
    }
    // The copy's session could not take this canvas either (this renderer
    // already holds one). An immediate re-import still renders; a deferred file
    // on an immediate renderer would drop its resources and draw nothing.
    console.warn(
      "Rive: could not attach the re-imported file's deferred session to this canvas; falling back to immediate rendering for this instance.",
    );
    // If a leftover session is why the attach failed, it would keep routing
    // the immediate file's draws into its recorder, which drops them.
    renderer.detachSession?.();
    const fallback = await file.reimport(false);
    // The deferred copy was only ever ours, so it always goes.
    copy.destroyIfUnused();
    if (this.destroyed) {
      fallback.destroyIfUnused();
      return;
    }
    this.riveFile = fallback;
    this.ownsRiveFile = true;
    if (ownsFile) {
      file.destroyIfUnused();
    }
  }

  // Reloads what this instance was playing. State the reload does not carry,
  // such as a view model instance bound by hand, starts over.
  private reloadForRestoredContext(): void {
    // A copy re-imported for this instance kept no source to reload from.
    const riveFile = this.ownsRiveFile ? undefined : this.riveFile;
    if (!this.src && !this.buffer && !riveFile) {
      this.stopRendering();
      if (!Rive.replayContextLostWarned) {
        Rive.replayContextLostWarned = true;
        console.warn(
          "Rive: the replay worker's WebGL context was restored, but this instance has no `src` or `buffer` to reload from, so its canvas stays blank.",
        );
      }
      return;
    }
    this.load({
      src: this.src,
      buffer: this.buffer,
      riveFile,
      artboard: this.activeArtboard,
      animations: this.playingAnimationNames.concat(this.pausedAnimationNames),
      stateMachines: this.playingStateMachineNames.concat(
        this.pausedStateMachineNames,
      ),
      autoplay: this.isPlaying,
      autoBind: this._viewModelInstance !== null,
      enableGPUCanvas: this.deferredRenderer,
    });
  }

  /**
   * Re-imports `file` deferred and attaches the copy's session to `renderer`.
   * The copy becomes this instance's file either way, unless the instance was
   * destroyed while it imported.
   */
  private async attachDeferredCopy(
    file: RiveFile,
    renderer: rc.WrappedRenderer,
  ): Promise<{ copy: RiveFile; attached: boolean }> {
    const copy = await file.reimport(true);
    if (this.destroyed) {
      // The renderer was deleted while we imported; attaching to it would hand
      // embind a deleted object.
      copy.destroyIfUnused();
      return { copy, attached: false };
    }
    this.riveFile = copy;
    this.ownsRiveFile = true;
    const copySession = copy.deferredSession;
    const attached =
      copySession !== null && renderer.attachSession?.(copySession) === true;
    if (attached) {
      copy.claimSession();
    }
    return { copy, attached };
  }

  // Initialize for playback
  private initArtboard(
    artboardName: string,
    animationNames: string[],
    stateMachineNames: string[],
    autoplay: boolean,
    autoBind: boolean,
  ): void {
    if (!this.file) {
      return;
    }
    // Fetch the artboard
    const rootArtboard = artboardName
      ? this.file.artboardByName(artboardName)
      : this.file.defaultArtboard();

    // Check we have a working artboard
    if (!rootArtboard) {
      throw new RiveError("Invalid artboard name or no default artboard");
    }

    this.artboard = rootArtboard;
    rootArtboard.volume = this._volume * audioManager.systemVolume;
    this.reportDisplayScale();

    // A new artboard has to be drawn, so a settled loop restarts.
    this.wake();
    // Initialize the animator
    this.animator = new Animator(
      this.runtime,
      this.artboard,
      this.eventManager,
    );
    this.animator.onInputChange = () => this.wake();

    // Initialize the animations; as loaded hasn't happened yet, we need to
    // suppress firing the play/pause events until the load event has fired. To
    // do this we tell the animator to suppress firing events, and add event
    // firing to the task queue.
    let instanceNames: string[];
    if (animationNames.length > 0 || stateMachineNames.length > 0) {
      instanceNames = animationNames.concat(stateMachineNames);
      this.animator.initLinearAnimations(animationNames, autoplay);
      this.animator.initStateMachines(stateMachineNames, autoplay, this._semanticsActive);
    } else {
      instanceNames = [this.animator.atLeastOne(autoplay, false, this._semanticsActive)];
    }
    // Queue up firing the playback events
    this.taskQueue.add({
      event: {
        type: autoplay ? EventType.Play : EventType.Pause,
        data: instanceNames,
      },
    });

    if (autoBind) {
      // Set the main view model instance (if the artboard has one)...
      const viewModel = this.file.defaultArtboardViewModel(rootArtboard);
      if (viewModel !== null) {
        const runtimeInstance = viewModel.defaultInstance();
        if (runtimeInstance !== null) {
          const viewModelInstance = new ViewModelInstance(
            runtimeInstance,
            null,
          );
          createFinalization(
            viewModelInstance,
            viewModelInstance.runtimeInstance,
          );
          this.setViewModelInstance(viewModelInstance);
        }
      }
      // ...and a default instance for each global view model (no longer
      // auto-created by the runtime), then apply everything in one rebind.
      for (const name of this.file.globalViewModelNames()) {
        const globalViewModel = this.file.viewModelByName(name);
        if (globalViewModel !== null) {
          const instance = new ViewModel(globalViewModel).defaultInstance();
          if (instance !== null) {
            this.setGlobalViewModelInstance(name, instance);
          }
        }
      }
      this.bind();
    }
  }

  /**
   * Draws a frame of the current artboard. Call it after changes the runtime
   * can't see, such as setting `canvas.width` directly.
   */
  public drawFrame() {
    // A settled instance resumes its loop from this frame, and a frame that
    // called this from a callback doesn't settle.
    this.removeFromSettledInstances();
    this._wakeGeneration++;
    // The session's own callback draws its frames, and nothing may be drawn
    // into them between two.
    if (this.inXR) {
      return;
    }
    if (document?.timeline?.currentTime) {
      if (this.loaded && this.artboard && !this.frameRequestId) {
        this.draw(null);
        this.runtime?.resolveAnimationFrame();
      }
    } else {
      this.scheduleRendering();
    }
  }

  // The renderer shrank the canvas from width x height because it can't draw
  // it at that size (WebGPU, past the device's texture limit). Bounds taken
  // from the canvas follow, so the artboard is laid out for the size drawn.
  private followRendererResize(width: number, height: number): void {
    // Measured against the size asked for, so repeated shrinks don't compound,
    // and along the longer side, where the fit's rounding matters least.
    this._sizeLimitedCanvas = {
      width: this.canvas.width,
      height: this.canvas.height,
      scale:
        Math.max(this.canvas.width, this.canvas.height) /
        Math.max(width, height),
    };
    this._overlayTransformDirty = true;
    this.reportDisplayScale();
    if (!this._layout) {
      return;
    }
    const { minX, minY, maxX, maxY } = this._layout;
    if (minX === 0 && minY === 0 && maxX === width && maxY === height) {
      this.resizeToCanvas();
      this._currentCanvasWidth = this.canvas.width;
      this._currentCanvasHeight = this.canvas.height;
    }
  }

  private _canvasSizeChanged(): boolean {
    let changed = false;
    if (this.canvas) {
      if (this.canvas.width !== this._currentCanvasWidth) {
        this._currentCanvasWidth = this.canvas.width;
        changed = true;
      }
      if (this.canvas.height !== this._currentCanvasHeight) {
        this._currentCanvasHeight = this.canvas.height;
        changed = true;
      }
    }
    return changed;
  }

  // Content the artboard's change flag cannot see: ore and GPU canvas commands
  // scripts record straight into the session. Must be read before the renderer
  // clears — clearing marks the stream, so a later read is true every frame.
  private _deferredWorkPending(): boolean {
    return this.riveFile?.deferredSession?.recordedThisFrame() ?? false;
  }

  /** Rive can move focus on its own, so reconcile the text session and DOM focus each frame. */
  private pollFocusState() {
    this.ensureKeyboardInteractions();
    const ki = this._keyboardInteractions;
    const activeSm = ki ? this.focusStateMachine : undefined;
    if (!ki || !activeSm || !(this.canvas instanceof HTMLCanvasElement)) {
      this._prevHasFocus = false;
      this._prevWantsTextInputSession = false;
      return;
    }

    const { hasFocus, expectsTextInput } = activeSm.focusState();
    this.syncTextInputSession(ki, this.wantsTextInputSession(expectsTextInput));
    this.syncRiveFocus(ki, this.canvas, hasFocus);
  }

  /** Begin/end the text session on wantsSession edges; decorate the proxy while it has DOM focus. */
  private syncTextInputSession(ki: KeyboardInteractions, wantsSession: boolean) {
    const host = ki.editingHost;
    const overlay = this._accessibilityOverlay;
    if (wantsSession) {
      const began = !this._prevWantsTextInputSession;
      if (began) {
        // In-domain or opted-in only; during pointer-down, pointer-up focuses instead.
        const focusProxy =
          !this._inPointerDownDrain &&
          (ki.isInFocusDomain(document.activeElement) ||
            !!this._focusOptions.allowFocusInterrupt);
        ki.beginTextInputSession(focusProxy);
      }
      // The <input> proxy stands in for the semantic DOM field only while it holds DOM focus.
      if (overlay && this._semanticTree) {
        if (host.hasDomFocus()) {
          overlay.syncEditingHost(this._semanticTree, host, began || !overlay.hasEditingHost());
        } else if (overlay.hasEditingHost()) {
          overlay.releaseEditingHost(this._semanticTree, host);
        }
      }
    } else if (this._prevWantsTextInputSession) {
      // Overlay hand-off first, ahead of endTextInputSession's park-on-canvas fallback.
      overlay?.releaseEditingHost(this._semanticTree, host);
      ki.endTextInputSession();
    }
    this._prevWantsTextInputSession = wantsSession;
  }

  /** Mirror Rive's hasFocus into the keyboard session state and, on opt-in, canvas focus. */
  private syncRiveFocus(
    ki: KeyboardInteractions,
    canvas: HTMLCanvasElement,
    hasFocus: boolean,
  ) {
    if (hasFocus) {
      ki.notifyRiveFocused();
      // Pull focus from outside Rive only with allowFocusInterrupt.
      if (!this._prevHasFocus) {
        if (
          !ki.isInFocusDomain(document.activeElement) &&
          this._focusOptions.allowFocusInterrupt
        ) {
          canvas.focus();
        }
        this._prevHasFocus = true;
      }
    } else {
      this._prevHasFocus = false;
      // Rive released focus internally (e.g. a state change): drop the Tab trap so the next
      // Tab leaves the canvas.
      if (ki.focusSessionState === FocusSessionState.RiveFocused) {
        ki.setFocusSessionState(FocusSessionState.NotFocused);
      }
    }
  }

  // rAF time of the last frame; 0 makes the next frame start the clock.
  private lastRenderTime = 0;

  // performance.now() at the current rAF batch's start; first frames seed from it.
  private static batchStart = { time: -1, now: 0 };

  // Tracks the current animation frame request
  private frameRequestId: number | null = null;

  /**
   * Used be draw to track when a second of active rendering time has passed.
   * Used for debugging purposes
   */
  private renderSecondTimer = 0;

  /**
   * Handles important sequence of reporting Rive events, advancing the state machine or animation, and invoking various callbacks
   * due to state changes, view model property changes, etc.
   * 
   * @param elapsedTime time to advance the state machine by
   * @param frameTime the rAF timestamp; omitted by pointer drains, which skip gamepad polling.
   * @returns false when only state machines are playing and none has anything left to animate
   */
  private advanceAndReportChanges(elapsedTime: number, frameTime?: number): boolean {
    // - Advance non-paused animations by the elapsed number of seconds
    // - Advance any animations that require scrubbing
    // - Advance to the first frame even when autoplay is false
    const activeAnimations = this.animator.animations
      .filter((a) => a.playing || a.needsScrub)
      // The scrubbed animations must be applied first to prevent weird artifacts
      // if the playing animations conflict with the scrubbed animating attribuates.
      .sort((first) => (first.needsScrub ? -1 : 1));
    for (const animation of activeAnimations) {
      animation.advance(elapsedTime);
      if (animation.instance.didLoop) {
        animation.loopCount += 1;
      }
      animation.apply(1.0);
    }

    // - Advance non-paused state machines by the elapsed number of seconds
    // - Advance to the first frame even when autoplay is false
    const activeStateMachines = this.animator.stateMachines.filter(
      (a) => a.playing,
    );
    let needsAdvance =
      activeAnimations.length > 0 || activeStateMachines.length === 0;
    // Gamepad input lands before this frame's advance.
    // Also, frameTime is not passed for other places this function is called (i.e. after pointer events)
    if (frameTime !== undefined) {
      this._gamepadInteractions?.handleGamepadInputs(
        frameTime,
        this.gamepadStateMachine?.instance,
      );
    }
    // Instrument the first 3 frames so the Performance timeline shows precise
    // per-call latency for advance, draw, and flush without polluting the trace.
    const _perfFrame =
      this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
    for (const stateMachine of activeStateMachines) {
      // Check for events before the current frame's state machine advance
      const numEventsReported = stateMachine.reportedEventCount();
      if (numEventsReported) {
        for (let i = 0; i < numEventsReported; i++) {
          const event = stateMachine.reportedEventAt(i);

          if (event) {
            if (event.type === RiveEventType.OpenUrl) {
              this.eventManager.fire({
                type: EventType.RiveEvent,
                data: event as rc.OpenUrlEvent,
              });
              // Handle the event side effect if explicitly enabled
              if (this.automaticallyHandleEvents) {
                const newAnchorTag = document.createElement("a");
                const { url, target } = event as rc.OpenUrlEvent;

                const sanitizedUrl = sanitizeUrl(url);
                url && newAnchorTag.setAttribute("href", sanitizedUrl);
                target && newAnchorTag.setAttribute("target", target);
                if (sanitizedUrl && sanitizedUrl !== BLANK_URL) {
                  newAnchorTag.click();
                }
              }
            } else {
              this.eventManager.fire({
                type: EventType.RiveEvent,
                data: event as rc.RiveEvent,
              });
            }
          }
        }
      }
      if (_perfFrame >= 0) performance.mark(`rive:sm-advance:start:f${_perfFrame}`);
      if (stateMachine.advanceAndApply(elapsedTime) !== false) {
        needsAdvance = true;
      }
      if (_perfFrame >= 0) {
        performance.mark(`rive:sm-advance:end:f${_perfFrame}`);
        performance.measure(`rive:sm-advance:f${_perfFrame}`, `rive:sm-advance:start:f${_perfFrame}`, `rive:sm-advance:end:f${_perfFrame}`);
      }

      if (this._semanticsActive) {
        const diff = stateMachine.drainSemanticsDiff();
        if (diff) {
          if (!this._semanticTree) {
            this._semanticTree = new SemanticTreeModel();
          }
          this._semanticTree.applyDiff(diff);
        }
      }
    }

    // Update the accessibility overlay after all state machines have
    // been advanced and their diffs applied to the tree model.
    if (
      this._semanticsActive &&
      this._semanticTree &&
      activeStateMachines.length > 0 &&
      this.canvas instanceof HTMLCanvasElement
    ) {
      if (!this._accessibilityOverlay) {
        const mainSm = activeStateMachines[0];
        this._accessibilityOverlay = new AccessibilityOverlay({
          canvas: this.canvas,
          instanceId: this._instanceId,
          semanticsOptions: this.semanticsOptions,
          allowFocusInterrupt: this._focusOptions.allowFocusInterrupt,
          isEditingHostFocused: this.isEditingHostFocused,
          fireAction: (nodeId, actionType) => {
            mainSm.fireSemanticAction(nodeId, actionType);
          },
          requestFocus: (nodeId) =>
            mainSm.focusSemanticNode(nodeId),
          clearFocus: () =>
            mainSm.clearFocus(),
        });
      }
      const overlayChange = this._accessibilityOverlay?.needsUpdate(this._semanticTree);
      if (overlayChange || this._overlayTransformDirty) {
        // Only recompute the artboard→canvas transform when something that
        // affects it changed (canvas geometry or a layout/dpr input). When only
        // the semantic tree changed we pass null and reuse the existing CSS
        // transform on the overlay container.
        let forwardMat: rc.Mat2D | null = null;
        if (overlayChange?.layoutChanged || this._overlayTransformDirty) {
          const fit = this._layout.runtimeFit(this.runtime);
          const alignment = this._layout.runtimeAlignment(this.runtime);
          forwardMat = this.runtime.computeAlignment(
            fit,
            alignment,
            {
              minX: this._layout.minX,
              minY: this._layout.minY,
              maxX: this._layout.maxX,
              maxY: this._layout.maxY,
            },
            this.artboard.bounds,
            this.canvasPixelRatio * this._layout.layoutScaleFactor,
          );
          this._overlayTransformDirty = false;
        }
        this._accessibilityOverlay!.update(
          this._semanticTree,
          forwardMat,
          this.canvasPixelRatio,
          this.artboard.bounds,
          overlayChange,
        );
        forwardMat?.delete();
      }
    }

    // For linear animations that have been applied to the artboard, advance it
    // by the elapsed time.
    if (this.animator.stateMachines.length == 0) {
      this.artboard.advance(elapsedTime);
    }

    // Check for any animations that looped
    this.animator.handleLooping();

    // Check for any state machines that had a state change
    this.animator.handleStateChanges();

    // Report advanced time
    this.animator.handleAdvancing(elapsedTime);

    // Poll focus state to see whether or not to blur or pull up a virtual keyboard for any change to a text input node.
    this.pollFocusState();

    // Reattaches after reset(), which doesn't rerun setupRiveListeners. Runs after the
    // advance so a new state machine has its initial focus before input arrives.
    this.ensureGamepadInteractions();

    // Handle callbacks for main view model property changes
    this._viewModelInstance?.handleCallbacks();

    // Handle callbacks for global view model property changes
    this._globalViewModelInstances.forEach((instance) => {
      if (instance) {
        instance.handleCallbacks();
      }
    });
    return needsAdvance;
  }

  /**
   * Draw rendering loop; renders animation frames at the correct time interval.
   * @param time the rAF timestamp, or null to draw now without advancing
   */
  private draw(time: number | null, onSecond?: VoidCallback): void {
    // Clear the frameRequestId, as we're now rendering a fresh frame
    this.frameRequestId = null;
    // load() tears the artboard down and re-inits asynchronously; a frame
    // queued before that lands here with nothing to draw.
    if (!this.artboard) {
      return;
    }
    // While settled, a timed frame only polls gamepads; pad input or an
    // out-of-frame draw wakes.
    // A headset is never still: its frames are drawn however quiet the
    // scene.
    if (this.isInSettledInstances && !this.inXR) {
      const padInput =
        time !== null &&
        !!this._gamepadInteractions?.handleGamepadInputs(
          time,
          this.gamepadStateMachine?.instance,
        );
      if (time !== null && !padInput) {
        if (this.needsNextFrame) {
          this.scheduleRendering();
        }
        return;
      }
      this.removeFromSettledInstances();
    }
    // The replay worker's context came back empty, so everything it held has
    // to be recorded again through a fresh renderer and session.
    if (this.renderer?.contextRestored?.() === true) {
      this.reloadForRestoredContext();
      return;
    }
    // The replay worker has yet to take the canvas or is still on earlier
    // frames. Waiting keeps its queue bounded, and the frame that follows
    // advances by the whole wait, so playback keeps time.
    if (this.renderer?.acceptsFrame?.() === false) {
      this.scheduleRendering();
      return;
    }
    const before = performance.now();

    // Instrument the first 3 frames so the Performance timeline shows precise
    // per-call latency for advance, draw, and flush without polluting the trace.
    const _perfFrame =
      this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;

    const batch = Rive.batchStart;
    if (time !== null && batch.time !== time) {
      batch.time = time;
      batch.now = before;
    }
    // A frame queued during a long task is stamped inside it: start at now.
    if (!this.lastRenderTime && time !== null) {
      this.lastRenderTime = Math.max(time, batch.now);
    } else if (time !== null && time < this.lastRenderTime) {
      // The now-seed can lead the next stamp by a vsync; restart, don't freeze.
      this.lastRenderTime = time;
    }
    // Out-of-frame draws keep the clock: timeline time is frozen per task.
    const frameTime =
      time === null ? this.lastRenderTime : Math.max(time, this.lastRenderTime);

    // Handle the onSecond callback
    this.renderSecondTimer += frameTime - this.lastRenderTime;
    if (this.renderSecondTimer > 5000) {
      this.renderSecondTimer = 0;
      onSecond?.();
    }

    // Calculate the elapsed time between frames in seconds
    const elapsedTime = (frameTime - this.lastRenderTime) / 1000;
    this.lastRenderTime = frameTime;

    const wakeGenerationAtFrameStart = this._wakeGeneration;
    const assetGenerationAtFrameStart = assetGeneration;
    const needsAdvance = this.advanceAndReportChanges(elapsedTime, time);

    const { renderer } = this;
    // Don't draw on a 0-size canvas; redraw once it has area. The observer
    // flags zero size late, so also check the surface itself.
    const hasSurface = this.canvas.width > 0 && this.canvas.height > 0;
    // A 0-second advance always reports work, so only a timed frame can settle.
    // A frame that can't draw, or that saw a wake during its callbacks, keeps going.
    // Deferred work must be read before the renderer clears below.
    const settles =
      this._enableSettling &&
      !this.inXR &&
      time !== null &&
      elapsedTime > 0 &&
      hasSurface &&
      !needsAdvance &&
      this._wakeGeneration === wakeGenerationAtFrameStart &&
      assetGeneration === assetGenerationAtFrameStart &&
      !this._deferredWorkPending();
    if (!hasSurface) {
      this._needsRedraw = true;
    }
    // A page may well hide a canvas nobody sees during a session.
    if ((!this._hasZeroSize || this.inXR) && hasSurface) {
      // If there was no dirt on this frame, do not clear and draw. The deferred
      // term has to be read here, before `clear()` below: clearing opens the
      // session's recording window and marks its stream, so a read taken after
      // it reports every frame as dirty and nothing is ever skipped.
      if (
        this.drawOptimization == DrawOptimizationOptions.AlwaysDraw ||
        // The wearer's head moves every frame, and the scripts are owed the
        // news of a session ending.
        this.inXR ||
        this._xrSessionChanged ||
        this.artboard.didChange() ||
        this._deferredWorkPending() ||
        this._needsRedraw ||
        this._canvasSizeChanged() ||
        this._needsFrames()
      ) {
        // Canvas must be wiped to prevent artifacts
        renderer.clear();
        renderer.save();

        // Update the renderer alignment if necessary
        if (_perfFrame >= 0) performance.mark(`rive:align-renderer:start:f${_perfFrame}`);
        this.alignRenderer();
        if (_perfFrame >= 0) {
          performance.mark(`rive:align-renderer:end:f${_perfFrame}`);
          performance.measure(`rive:align-renderer:f${_perfFrame}`, `rive:align-renderer:start:f${_perfFrame}`, `rive:align-renderer:end:f${_perfFrame}`);
        }

        if (_perfFrame >= 0) performance.mark(`rive:artboard-draw:start:f${_perfFrame}`);
        if (this._xrSessionChanged) {
          this._xrSessionChanged = false;
          this.artboard.xrSessionChanged?.();
        }
        this.artboard.draw(renderer);
        if (this.inXR) {
          this.artboard.xrDraw?.();
        }
        if (_perfFrame >= 0) {
          performance.mark(`rive:artboard-draw:end:f${_perfFrame}`);
          performance.measure(`rive:artboard-draw:f${_perfFrame}`, `rive:artboard-draw:start:f${_perfFrame}`, `rive:artboard-draw:end:f${_perfFrame}`);
        }

        renderer.restore();

        if (_perfFrame >= 0) performance.mark(`rive:renderer-flush:start:f${_perfFrame}`);
        renderer.flush();
        if (_perfFrame >= 0) {
          performance.mark(`rive:renderer-flush:end:f${_perfFrame}`);
          performance.measure(`rive:renderer-flush:f${_perfFrame}`, `rive:renderer-flush:start:f${_perfFrame}`, `rive:renderer-flush:end:f${_perfFrame}`);
        }

        this._needsRedraw = false;
      }
    }

    // Add duration to create frame to durations array
    this.frameCount++;
    const after = performance.now();
    this.frameTimes.push(after);
    this.durations.push(after - before);
    while (this.frameTimes[0] <= after - 1000) {
      this.frameTimes.shift();
      this.durations.shift();
    }

    // Frames keep coming, paused or not, until replay is done with builds.
    const needsFrames = this._needsFrames();

    // Calling requestAnimationFrame will rerun draw() at the correct rate:
    // https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations
    if (this.animator.isPlaying) {
      if (settles && !needsFrames) {
        this.addToSettledInstances();
        // A wake restarts from elapsedTime 0 instead of the time spent settled.
        this.lastRenderTime = 0;
      }
      if (this.needsNextFrame) {
        // Request a new rendering frame
        this.scheduleRendering();
      }
    } else if (this.animator.isPaused) {
      // Reset the end time so on playback it starts at the correct frame
      this.lastRenderTime = 0;
    } else if (this.animator.isStopped) {
      // Reset animation instances, artboard and time
      // TODO: implement this properly when we have instancing
      // this.initArtboard();
      // this.drawFrame();
      this.lastRenderTime = 0;
    }
    // With no surface nothing replays, so the resize that restores it redraws.
    const canReplay = hasSurface && !this._hasZeroSize;
    if (needsFrames && canReplay && !this._explicitlyStoppedRendering) {
      this.scheduleRendering();
    }
  }

  /**
   * Align the renderer
   */
  private alignRenderer(): void {
    const { renderer, runtime, _layout, artboard } = this;
    // Align things up safe in the knowledge we can restore if changed
    renderer.align(
      _layout.runtimeFit(runtime),
      _layout.runtimeAlignment(runtime),
      {
        minX: _layout.minX,
        minY: _layout.minY,
        maxX: _layout.maxX,
        maxY: _layout.maxY,
      },
      artboard.bounds,
      this.canvasPixelRatio * _layout.layoutScaleFactor,
    );
  }

  /** The number of frames drawn in the last second. */
  public get fps() {
    return this.durations.length;
  }

  /**
   * The average time to draw a frame over the last second, in milliseconds.
   * A string with 4 decimal places, or `0` before any frame is drawn.
   */
  public get frameTime() {
    if (this.durations.length === 0) {
      return 0;
    }
    return (
      this.durations.reduce((a, b) => a + b, 0) / this.durations.length
    ).toFixed(4);
  }

  /**
   * Frees every native object this instance holds: the artboard, animation
   * and state machine instances and the renderer. It releases its reference
   * to the file, which is freed once nothing else uses it. Create a new
   * {@link Rive} instance to show the graphic again.
   */
  public cleanup() {
    if (this._enableSettling && !this.destroyed) {
      settlingEnabledInstanceCount--;
    }
    this.destroyed = true;
    this.removeFromSettledInstances();
    this.stopXR();
    // Stop the renderer if it hasn't already been stopped.
    this.stopRendering();
    // Make the GL context backing this renderer current before any WASM teardown
    // that frees GPU resources. Binding here covers the artboard/file deletes;
    // deleteRiveRenderer() re-binds for the renderer's own delete. No-op on the
    // canvas2d build
    this.renderer?.bindContext?.();
    // Clean up any artboard, animation or state machine instances.
    this.cleanupInstances();
    // Remove from observer
    if (this._observed !== null) {
      observers.remove(this._observed);
    }
    this.removeRiveListeners();
    // The file and its session go before the renderer: the session's replay
    // state lives in the renderer's context. But the renderer must let go of
    // the session first — its detach handle dies with session.delete(), and a
    // later detach would pass embind a deleted object.
    if (this.renderer) {
      this.renderer.detachSession?.();
    }
    this.releaseCurrentRiveFile(/* isTeardown */ true);
    this.riveFile = null;
    this.deleteRiveRenderer();
    if (this._audioEventListener !== null) {
      audioManager.remove(this._audioEventListener);
      this._audioEventListener = null;
    }
    if (this._pageVisibilityHandler) {
      document.removeEventListener('visibilitychange', this._pageVisibilityHandler);
      this._pageVisibilityHandler = null;
    }
    this.releaseViewModelInstance(this._viewModelInstance);
    this._viewModelInstance = null;
    this._globalViewModelInstances.forEach((instance) =>
      this.releaseViewModelInstance(instance),
    );
    this._globalViewModelInstances.clear();
    this._dataEnums = null;
  }

  /**
   * Drops this instance's hold on `this.riveFile`. A reference taken through
   * getInstance() is given back; a file we imported but never referenced is
   * released outright so its session goes with it. A caller-supplied file we
   * never referenced is left alone.
   *
   * `isTeardown` distinguishes cleanup() from a reload. Teardown always hands
   * the reference back, as it always has. A reload must not do that for a
   * caller-supplied file: a RiveFile carries no reference for its creator, so
   * releasing here would take the last one and destroy a file the caller still
   * holds.
   */
  private releaseCurrentRiveFile(isTeardown: boolean): void {
    if (this.file) {
      if (isTeardown || this.ownsRiveFile) {
        this.riveFile?.cleanup();
      }
      this.file = null;
    } else if (this.ownsRiveFile) {
      this.riveFile?.destroyIfUnused();
    }
  }

  /**
   * Frees the renderer. Only call it when you no longer need to render Rive
   * content on the page.
   */
  public deleteRiveRenderer() {
    this.stopXR();
    if (this.renderer) {
      // A session outliving this renderer has to stop pointing at it, and its
      // replay state has to drop while this context is still alive. No-op when
      // nothing was ever attached.
      this.renderer.detachSession?.();
      this.renderer.delete();
    }
    this.renderer = null;
  }

  /**
   * Whether this instance is rendering through a deferred session. False
   * whenever a fallback ran, whatever was requested.
   *
   * @experimental
   */
  public get deferredRendererActive(): boolean {
    return this.renderer?.deferredActive?.() ?? false;
  }

  /**
   * The number of pipelines this content made that are still building on
   * WebGL. 0 where builds don't run in the background, or the context failed
   * or was lost. Otherwise above 0 until a frame that needs them draws, a
   * lane's held frame aside.
   *
   * @experimental
   */
  public get pendingShaderBuilds(): number {
    return this.renderer?.pendingShaderBuilds?.() ?? 0;
  }

  // Builds, a held frame's redraw, or GL cleanup still need frames.
  private _needsFrames(): boolean {
    return this.renderer?.needsFrames?.() ?? false;
  }

  /**
   * Frees the animation and state machine instances and detaches input
   * listeners. Don't play or draw until you call {@link Rive.reset} or
   * {@link Rive.load}.
   */
  public cleanupInstances() {
    if (this.eventCleanup !== null) {
      this.eventCleanup();
    }
    this.cleanupKeyboardInteractions();
    this.cleanupGamepadInteractions();
    // Tear down semantics before deleting state machines — the overlay's action
    // closures point at instances that stop() is about to free.
    this.cleanupSemantics();
    // Delete all animation and state machine instances synchronously via the
    // animator
    this.animator?.stop();
    if (this.artboard) {
      this.artboard.delete();
      this.artboard = null;
    }
  }

  /**
   * Tries to query the setup Artboard for a text run node with the given name.
   *
   * @param textRunName - Name of the text run node associated with a text object
   * @returns - TextValueRun node or undefined if the text run cannot be queried
   */
  private retrieveTextRun(textRunName: string): rc.TextValueRun | undefined {
    if (!textRunName) {
      console.warn("No text run name provided");
      return;
    }
    if (!this.artboard) {
      console.warn("Tried to access text run, but the Artboard is null");
      return;
    }
    const textRun: rc.TextValueRun = this.artboard.textRun(textRunName);
    if (!textRun) {
      console.warn(
        `Could not access a text run with name '${textRunName}' in the '${this.artboard?.name}' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime.`,
      );
      return;
    }
    return textRun;
  }

  /**
   * The text of a named text run on the active artboard.
   *
   * @param textRunName - The name of the text run.
   * @returns The text, or `undefined` if there's no text run with that name.
   * @deprecated Text run APIs are deprecated and will be removed in a future
   *   major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}.
   */
  public getTextRunValue(textRunName: string): string | undefined {
    warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
    const textRun = this.retrieveTextRun(textRunName);
    return textRun ? textRun.text : undefined;
  }

  /**
   * Sets the text of a named text run on the active artboard. Does nothing if
   * there's no text run with that name.
   *
   * @param textRunName - The name of the text run.
   * @param textRunValue - The text to set.
   * @deprecated Text run APIs are deprecated and will be removed in a future
   *   major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}.
   */
  public setTextRunValue(textRunName: string, textRunValue: string): void {
    this.wake();
    warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
    const textRun = this.retrieveTextRun(textRunName);
    if (textRun) {
      textRun.text = textRunValue;
    }
  }

  /**
   * Warns when playback-control names match linear animations in the
   * Animator's instanced context; state machine playback remain supported.
   *
   * Remove for v3 release
   */
  private warnIfLinearAnimationNames(names: string[], methodName: string): void {
    if (
      this.animator &&
      this.animator.animations.some((a) => names.includes(a.name))
    ) {
      warnDeprecatedAnimationNames(methodName);
    }
  }

  /**
   * Plays the named state machine, or resumes everything when you leave out
   * the name. Called before load, it runs once the file loads.
   *
   * @param animationNames - The state machine to play. Passing linear
   *   animation names, or an array of names, is deprecated: control playback
   *   with a state machine, and pass one name, the only form the next major
   *   version accepts.
   * @param autoplay - Ignored. Kept for backward compatibility.
   */
  public play(animationNames?: string | string[], autoplay?: true): void {
    warnIfNamesArray(animationNames, "play");
    const names = mapToStringArray(animationNames);

    // If the file's not loaded, queue up the play
    if (!this.readyForPlaying) {
      this.taskQueue.add({
        action: () => this.play(animationNames, autoplay),
      });
      return;
    }
    this.animator.play(names);
    this.warnIfLinearAnimationNames(names, "play");
    this.syncSemanticsOnStateMachines();
    if (this.eventCleanup) {
      this.eventCleanup();
    }
    this.cleanupKeyboardInteractions();
    this.setupRiveListeners();
    this.startRendering();
  }

  /**
   * Pauses the named state machine, or everything when you leave out the
   * name. Called before load, it runs once the file loads.
   *
   * @param animationNames - The state machine to pause. Passing linear
   *   animation names, or an array of names, is deprecated: control playback
   *   with a state machine, and pass one name, the only form the next major
   *   version accepts.
   */
  public pause(animationNames?: string | string[]): void {
    warnIfNamesArray(animationNames, "pause");
    const names = mapToStringArray(animationNames);

    // If the file's not loaded, early out, nothing to pause
    if (!this.readyForPlaying) {
      this.taskQueue.add({
        action: () => this.pause(animationNames),
      });
      return;
    }
    if (this.eventCleanup) {
      this.eventCleanup();
    }
    this.cleanupKeyboardInteractions();
    this.animator.pause(names);
    this.removeFromSettledInstancesIfNotPlaying();
    this.warnIfLinearAnimationNames(names, "pause");
  }

  /**
   * Moves the named playing or paused linear animations to a time and draws
   * a frame.
   *
   * @param animationNames - The animations to scrub. With none, nothing
   *   moves.
   * @param value - The time to move to, in seconds.
   * @deprecated `scrub()` is deprecated and will be removed in a future major
   *   version. Use a state machine to control playback instead.
   */
  public scrub(animationNames?: string | string[], value?: number): void {
    warnOnce(
      DeprecationKeys.scrub,
      "`scrub()` is deprecated and will be removed in a future major version: " +
        "use a state machine to control playback instead.",
    );
    const names = mapToStringArray(animationNames);

    // If the file's not loaded, early out, nothing to pause
    if (!this.readyForPlaying) {
      this.taskQueue.add({
        action: () => this.scrub(animationNames, value),
      });
      return;
    }
    // Scrub the animation time; we draw a single frame here so that if
    // nothing's currently playing, the scrubbed animation is still rendered/
    this.animator.scrub(names, value || 0);
    this.drawFrame();
  }

  /**
   * Stops the named state machine, or everything when you leave out the name,
   * and frees its instance. Called before load, it runs once the file loads.
   *
   * @param animationNames - The state machine to stop. Passing linear
   *   animation names, or an array of names, is deprecated: control playback
   *   with a state machine, and pass one name, the only form the next major
   *   version accepts.
   */
  public stop(animationNames?: string | string[] | undefined): void {
    warnIfNamesArray(animationNames, "stop");
    const names = mapToStringArray(animationNames);
    // If the file's not loaded, early out, nothing to pause
    if (!this.readyForPlaying) {
      this.taskQueue.add({
        action: () => this.stop(animationNames),
      });
      return;
    }
    this.warnIfLinearAnimationNames(names, "stop");
    // If there is no artboard, this.animator will be undefined
    // Before the state machines go, as a held pointer lock is theirs to lose.
    if (this.eventCleanup) {
      this.eventCleanup();
    }
    if (this.animator) {
      this.animator.stop(names);
    }
    this.cleanupKeyboardInteractions();
    this.cleanupSemantics();
    this.removeFromSettledInstancesIfNotPlaying();
  }

  /**
   * Stops playback and re-creates the artboard from the file, discarding its
   * current state. Options you leave out fall back to the file's defaults, not
   * to what was playing before.
   *
   * @param params - What to reset to. Leave out to load the file's default
   *   artboard, paused.
   */
  public reset(params?: RiveResetParameters): void {
    // Get the current artboard, animations, state machines, and playback states
    const artBoardName = params?.artboard;
    const {
      startingAnimationNames: animationNames,
      startingStateMachineNames: stateMachineNames,
    } = resolveStartingPlayback({
      stateMachine: params?.stateMachine,
      animations: params?.animations,
      stateMachines: params?.stateMachines,
    });
    const autoplay = params?.autoplay ?? false;
    const autoBind = params?.autoBind ?? false;

    // Stop everything and clean up
    this.cleanupInstances();

    // Reinitialize an artboard instance with the state
    this.initArtboard(
      artBoardName,
      animationNames,
      stateMachineNames,
      autoplay,
      autoBind,
    );
    // Only drain the task queue once playback commands can execute; tasks
    // queued before then re-add themselves in a loop.
    if (this.readyForPlaying) {
      this.taskQueue.process();
    }
  }

  /**
   * Stops playback and loads a new file, keeping the event subscriptions.
   *
   * @param params - The file to load and how to play it.
   * @throws If `params` has no `src`, `buffer` or `riveFile`. Playback is left
   *   running.
   */
  public load(params: RiveLoadParameters): void {
    // Before stop(), so a call with no source leaves playback running.
    if (!params.src && !params.buffer && !params.riveFile) {
      throw new RiveError(Rive.missingErrorMessage);
    }
    this.stopXR();
    // Stop all animations
    this.stop();
    // Reinitialize
    this.init(params);
  }

  /**
   * The layout the artboard is drawn with. Treat it as immutable: to change
   * it, set a new {@link Layout}, for example from {@link Layout.copyWith}.
   */
  public set layout(layout: Layout) {
    this.wake();
    this._layout = layout;
    this.reportDisplayScale();
    // Fit/alignment/bounds feed the overlay transform.
    this._overlayTransformDirty = true;
    // If the maxX or maxY are 0, then set them to the canvas width and height
    if (!layout.maxX || !layout.maxY) {
      this.resizeToCanvas();
    }
    if (this.loaded && !this.animator.isPlaying) {
      this.drawFrame();
    }
  }

  public get layout() {
    return this._layout;
  }

  /**
   * Sets the layout's bounds to the canvas's current size. Call it after you
   * resize the canvas yourself; {@link Rive.resizeDrawingSurfaceToCanvas}
   * calls it for you.
   */
  public resizeToCanvas() {
    this.wake();
    this._layout = this.layout.copyWith({
      minX: 0,
      minY: 0,
      maxX: this.canvas.width,
      maxY: this.canvas.height,
    });
    // Layout bounds feed the overlay transform.
    this._overlayTransformDirty = true;
  }

  /**
   * Sizes the canvas's drawing surface to its displayed (CSS) size times the
   * device pixel ratio, so it renders sharply, then resizes the layout to
   * match and draws a frame. Call it from a window resize listener.
   *
   * Sets {@link Rive.devicePixelRatioUsed}. With a {@link Layout.fit} of
   * {@link Fit.Layout}, also sets the artboard's size. Does nothing for an
   * `OffscreenCanvas`.
   *
   * @param customDevicePixelRatio - The ratio to use instead of
   *   `window.devicePixelRatio`.
   */
  public resizeDrawingSurfaceToCanvas(customDevicePixelRatio?: number) {
    if (this.canvas instanceof HTMLCanvasElement && !!window) {
      const { width, height } = this.canvas.getBoundingClientRect();
      const dpr = customDevicePixelRatio || window.devicePixelRatio || 1;
      this.canvas.width = dpr * width;
      this.canvas.height = dpr * height;
      // After sizing, so the scale it reports reads the canvas's new size.
      this.devicePixelRatioUsed = dpr;
      this._needsRedraw = true;
      this.resizeToCanvas();

      if (this.layout.fit === Fit.Layout && this.artboard) {
        const scaleFactor = this._layout.layoutScaleFactor;
        this.artboard.width = width / scaleFactor;
        this.artboard.height = height / scaleFactor;
      }

      this.drawFrame();
    }
  }

  /** The `src` URL the file was loaded from, or `undefined` for a buffer. */
  public get source(): string {
    return this.src;
  }

  /** The name of the active artboard, or `""` before load. */
  public get activeArtboard(): string {
    return this.artboard ? this.artboard.name : "";
  }

  /**
   * The semantic tree model, or `null` when semantics are off. The overlay
   * and your code can use it to inspect the current semantic tree.
   */
  public get semanticTree(): SemanticTreeModel | null {
    return this._semanticTree;
  }

  /**
   * The accessibility overlay, or `null` when semantics are off. Use it to
   * inspect this instance's overlay.
   */
  public get accessibilityOverlay(): AccessibilityOverlay | null {
    return this._accessibilityOverlay;
  }

  /**
   * The names of the active artboard's linear animations. Empty before load.
   */
  public get animationNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded || !this.artboard) {
      return [];
    }
    const animationNames: string[] = [];
    for (let i = 0; i < this.artboard.animationCount(); i++) {
      animationNames.push(this.artboard.animationByIndex(i).name);
    }
    return animationNames;
  }

  /** The names of the active artboard's state machines. Empty before load. */
  public get stateMachineNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded || !this.artboard) {
      return [];
    }
    const stateMachineNames: string[] = [];
    for (let i = 0; i < this.artboard.stateMachineCount(); i++) {
      stateMachineNames.push(this.artboard.stateMachineByIndex(i).name);
    }
    return stateMachineNames;
  }

  /**
   * The inputs of a playing or paused state machine.
   *
   * @param name - The name of the state machine.
   * @returns The inputs, or `undefined` if no state machine with that name is
   *   playing or paused, or before load.
   * @deprecated State machine inputs are deprecated and will be removed in a
   *   future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
   */
  public stateMachineInputs(name: string): StateMachineInput[] | undefined {
    warnOnce(
      DeprecationKeys.stateMachineInputs,
      stateMachineInputsDeprecationWarning,
    );
    // If the file's not loaded, early out, nothing to pause
    if (!this.loaded) {
      return;
    }
    const stateMachine = this.animator.stateMachines.find(
      (m) => m.name === name,
    );
    return stateMachine?.inputs;
  }

  // Returns the input with the provided name at the given path
  private retrieveInputAtPath(
    name: string,
    path: string,
  ): rc.SMIInput | undefined {
    if (!name) {
      console.warn(`No input name provided for path '${path}'`);
      return;
    }
    if (!this.artboard) {
      console.warn(
        `Tried to access input: '${name}', at path: '${path}', but the Artboard is null`,
      );
      return;
    }
    const input: rc.SMIInput = this.artboard.inputByPath(name, path);

    if (!input) {
      console.warn(
        `Could not access an input with name: '${name}', at path:'${path}'`,
      );
      return;
    }
    return input;
  }

  /**
   * Sets a boolean input of a nested artboard's state machine.
   *
   * @param inputName - The name of the boolean input.
   * @param value - The value to set it to.
   * @param path - The path of the nested artboard the input is in.
   * @deprecated State machine inputs are deprecated and will be removed in a
   *   future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
   */
  public setBooleanStateAtPath(
    inputName: string,
    value: boolean,
    path: string,
  ) {
    this.wake();
    warnOnce(
      DeprecationKeys.stateMachineInputs,
      stateMachineInputsDeprecationWarning,
    );
    const input: rc.SMIInput = this.retrieveInputAtPath(inputName, path);
    if (!input) return;

    if (input.type === StateMachineInputType.Boolean) {
      input.asBool().value = value;
    } else {
      console.warn(
        `Input with name: '${inputName}', at path:'${path}' is not a boolean`,
      );
    }
  }

  /**
   * Sets a number input of a nested artboard's state machine.
   *
   * @param inputName - The name of the number input.
   * @param value - The value to set it to.
   * @param path - The path of the nested artboard the input is in.
   * @deprecated State machine inputs are deprecated and will be removed in a
   *   future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
   */
  public setNumberStateAtPath(inputName: string, value: number, path: string) {
    this.wake();
    warnOnce(
      DeprecationKeys.stateMachineInputs,
      stateMachineInputsDeprecationWarning,
    );
    const input: rc.SMIInput = this.retrieveInputAtPath(inputName, path);
    if (!input) return;

    if (input.type === StateMachineInputType.Number) {
      input.asNumber().value = value;
    } else {
      console.warn(
        `Input with name: '${inputName}', at path:'${path}' is not a number`,
      );
    }
  }

  /**
   * Fires a trigger input of a nested artboard's state machine.
   *
   * @param inputName - The name of the trigger input.
   * @param path - The path of the nested artboard the input is in.
   * @deprecated State machine inputs are deprecated and will be removed in a
   *   future major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}.
   */
  public fireStateAtPath(inputName: string, path: string) {
    this.wake();
    warnOnce(
      DeprecationKeys.stateMachineInputs,
      stateMachineInputsDeprecationWarning,
    );
    const input: rc.SMIInput = this.retrieveInputAtPath(inputName, path);
    if (!input) return;

    if (input.type === StateMachineInputType.Trigger) {
      input.asTrigger().fire();
    } else {
      console.warn(
        `Input with name: '${inputName}', at path:'${path}' is not a trigger`,
      );
    }
  }

  // Returns the TextValueRun object for the provided name at the given path
  private retrieveTextAtPath(
    name: string,
    path: string,
  ): rc.TextValueRun | undefined {
    if (!name) {
      console.warn(`No text name provided for path '${path}'`);
      return;
    }
    if (!path) {
      console.warn(`No path provided for text '${name}'`);
      return;
    }
    if (!this.artboard) {
      console.warn(
        `Tried to access text: '${name}', at path: '${path}', but the Artboard is null`,
      );
      return;
    }
    const text: rc.TextValueRun = this.artboard.textByPath(name, path);
    if (!text) {
      console.warn(
        `Could not access text with name: '${name}', at path:'${path}'`,
      );
      return;
    }
    return text;
  }

  /**
   * The text of a named text run in a nested artboard. Logs a warning if
   * there's no such text run.
   *
   * @param textName - The name of the text run.
   * @param path - The `/`-separated path of the nested artboard the text run
   *   is in: `"artboard1"` one level deep, `"group/nestedGroup"` two.
   * @returns The text, or `undefined` if there's no such text run.
   * @deprecated Text run APIs are deprecated and will be removed in a future
   *   major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}.
   */
  public getTextRunValueAtPath(
    textName: string,
    path: string,
  ): string | undefined {
    warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
    const run: rc.TextValueRun = this.retrieveTextAtPath(textName, path);
    if (!run) {
      console.warn(
        `Could not get text with name: '${textName}', at path:'${path}'`,
      );
      return;
    }
    return run.text;
  }

  /**
   * Sets the text of a named text run in a nested artboard. Logs a warning if
   * there's no such text run.
   *
   * @param textName - The name of the text run.
   * @param value - The text to set.
   * @param path - The `/`-separated path of the nested artboard the text run
   *   is in: `"artboard1"` one level deep, `"group/nestedGroup"` two.
   * @deprecated Text run APIs are deprecated and will be removed in a future
   *   major version. Use data binding instead. See
   *   {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}.
   */
  public setTextRunValueAtPath(textName: string, value: string, path: string) {
    this.wake();
    warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
    const run: rc.TextValueRun = this.retrieveTextAtPath(textName, path);
    if (!run) {
      console.warn(
        `Could not set text with name: '${textName}', at path:'${path}'`,
      );
      return;
    }
    run.text = value;
  }

  /** The names of the playing state machines. Empty before load. */
  public get playingStateMachineNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded) {
      return [];
    }
    return this.animator.stateMachines
      .filter((m) => m.playing)
      .map((m) => m.name);
  }

  /** The names of the playing linear animations. Empty before load. */
  public get playingAnimationNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded) {
      return [];
    }
    return this.animator.animations.filter((a) => a.playing).map((a) => a.name);
  }

  /** The names of the paused linear animations. Empty before load. */
  public get pausedAnimationNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded) {
      return [];
    }
    return this.animator.animations
      .filter((a) => !a.playing)
      .map((a) => a.name);
  }

  /** The names of the paused state machines. Empty before load. */
  public get pausedStateMachineNames(): string[] {
    // If the file's not loaded, we got nothing to return
    if (!this.loaded) {
      return [];
    }
    return this.animator.stateMachines
      .filter((m) => !m.playing)
      .map((m) => m.name);
  }

  /** Whether any state machine or animation is playing. */
  public get isPlaying(): boolean {
    return this.animator.isPlaying;
  }

  /**
   * Whether there's at least one state machine or animation and none of them
   * are playing.
   */
  public get isPaused(): boolean {
    return this.animator.isPaused;
  }

  /**
   * Whether there are no state machines or animations, playing or paused:
   * before load, or after calling {@link Rive.stop} with no names.
   */
  public get isStopped(): boolean {
    return this.animator?.isStopped ?? true;
  }

  /** The active artboard's bounds, or `undefined` before load. */
  public get bounds(): Bounds {
    return this.artboard ? this.artboard.bounds : undefined;
  }

  /**
   * Subscribes to an event type.
   *
   * Subscribing to {@link EventType.RiveEvent}, {@link EventType.StateChange}
   * or {@link EventType.Loop} is deprecated: use data binding instead. See
   * {@link https://rive.app/docs/editor/data-binding/migration-guide#communicating-with-code-via-events}.
   *
   * @param type - The type of event to subscribe to.
   * @param callback - Called each time the event occurs.
   */
  public on(type: EventType, callback: EventCallback) {
    if (type === EventType.RiveEvent) {
      warnOnce(DeprecationKeys.riveEvents, riveEventsDeprecationWarning);
    } else if (type === EventType.StateChange) {
      warnOnce(
        DeprecationKeys.stateChangeEvents,
        stateChangeEventsDeprecationWarning,
      );
    } else if (type === EventType.Loop) {
      warnOnce(DeprecationKeys.loopEvents, loopEventsDeprecationWarning);
    }
    this.eventManager.add({
      type: type,
      callback: callback,
    });
  }

  /**
   * Unsubscribes a callback from an event type.
   *
   * @param type - The type of event to unsubscribe from.
   * @param callback - The callback to unsubscribe.
   */
  public off(type: EventType, callback: EventCallback) {
    this.eventManager.remove({
      type: type,
      callback: callback,
    });
  }

  /**
   * Unsubscribes a callback from an event type.
   *
   * @param type - The type of event to unsubscribe from.
   * @param callback - The callback to unsubscribe.
   * @deprecated Use {@link Rive.off} instead.
   */
  public unsubscribe(type: EventType, callback: EventCallback) {
    warnOnce(
      DeprecationKeys.legacyUnsubscribe,
      "This function is deprecated: please use `off()` instead.",
    );
    this.off(type, callback);
  }

  /**
   * Unsubscribes every callback from an event type, or from all types.
   *
   * @param type - The type of event to unsubscribe from. Leave out for all
   *   types.
   */
  public removeAllRiveEventListeners(type?: EventType) {
    this.eventManager.removeAll(type);
  }

  /**
   * Unsubscribes every callback from an event type, or from all types.
   *
   * @param type - The type of event to unsubscribe from. Leave out for all
   *   types.
   * @deprecated Use {@link Rive.removeAllRiveEventListeners} instead.
   */
  public unsubscribeAll(type?: EventType) {
    warnOnce(
      DeprecationKeys.legacyUnsubscribe,
      "This function is deprecated: please use `removeAllRiveEventListeners()` instead.",
    );
    this.removeAllRiveEventListeners(type);
  }

  /**
   * Stops the render loop, for example while the graphic isn't visible.
   * Unlike {@link Rive.pause}, it doesn't change playback state.
   *
   * Only {@link Rive.startRendering} starts the loop again. Playing state
   * machines and animations then continue from where they would have been if
   * rendering had never stopped.
   */
  public stopRendering() {
    this._explicitlyStoppedRendering = true;
    if (this.loaded && this.frameRequestId) {
      if (this.runtime.cancelAnimationFrame) {
        this.runtime.cancelAnimationFrame(this.frameRequestId);
      } else {
        cancelAnimationFrame(this.frameRequestId);
      }
      this.frameRequestId = null;
    }
  }

  /**
   * Starts the render loop again after {@link Rive.stopRendering}. Does
   * nothing if it's already running.
   */
  public startRendering() {
    this._explicitlyStoppedRendering = false;
    this.drawFrame();
  }

  /**
   * Whether {@link RiveParameters.enableSettling} has stopped the render loop
   * because every playing state machine has nothing left to animate. Not set
   * by {@link Rive.pause} or {@link Rive.stopRendering}.
   */
  public get isSettled(): boolean {
    return this.isInSettledInstances && !!this.animator?.isPlaying;
  }

  private get isInSettledInstances(): boolean {
    return settledInstances.has(this);
  }

  private addToSettledInstances(): void {
    settledInstances.add(this);
  }

  private removeFromSettledInstances(): void {
    settledInstances.delete(this);
  }

  // A paused or stopped loop isn't settled: wakes leave it alone until play()
  // starts rendering again, as they do when settling is off.
  private removeFromSettledInstancesIfNotPlaying(): void {
    if (!this.animator?.isPlaying) {
      this.removeFromSettledInstances();
    }
  }

  /** Whether the loop needs another frame: always, unless settled with no gamepad to poll. */
  private get needsNextFrame(): boolean {
    return (
      !this.isInSettledInstances ||
      (!!this.animator?.isPlaying && !!this._gamepadInteractions?.isPolling)
    );
  }

  /** The state machine that receives gamepad input. */
  private get gamepadStateMachine(): StateMachine | undefined {
    return this.animator.stateMachines.find((sm) => sm.playing);
  }

  /** Records a change, and restarts the loop if it stopped because it settled. */
  private wake(): void {
    this._wakeGeneration++;
    if (!this.isInSettledInstances) {
      return;
    }
    this.removeFromSettledInstances();
    if (!this._explicitlyStoppedRendering) {
      this.scheduleRendering();
    }
  }

  /**
   * @experimental
   *
   * Starts a WebXR session showing this instance's file in the headset. Needs
   * `xr: true` at construction and must be called from a user gesture such as
   * a click. Rejects when the page, browser or device cannot start one.
   * The session paces the drawing until `exitXR`, whatever `stopRendering`
   * said, since a headset with no new frames shows the wearer nothing.
   *
   * `mode` overrides what the file's scripts asked for: `"vr"` shows only
   * the file, `"room"` the real room behind it. With neither, a headset
   * shows the room where it can and a phone or tablet stays in VR, so its
   * camera never starts unasked. A browser that refuses the room gets VR,
   * and the file's scripts read which from `XRViews.blendMode`.
   */
  public async enterXR(mode?: XRMode): Promise<void> {
    const session = this.riveFile?.xrSession ?? null;
    const renderer = this.renderer;
    if (!this.xr || !this.loaded || !renderer || session === null) {
      throw new XRUnavailableError(
        "Rive: enterXR needs `xr: true` on a loaded instance of a webgl2 or webgpu package.",
      );
    }
    if (this.inXR) {
      return;
    }
    const driver = new XRDriver(
      this.canvas,
      renderer as rc.Renderer,
      session,
      (pointer) => this.pointInXR(pointer),
      (time, changed, resumed) => {
        if (resumed) {
          // The frames that went missing are not time the scene lived.
          this.lastRenderTime = 0;
        }
        this._xrSessionChanged = this._xrSessionChanged || changed;
        this.draw(time);
        this.runtime?.resolveAnimationFrame();
      },
      () => {
        this.pointInXR(null);
        this._xrDriver = null;
        // The scripts hear of the end on the page's next frame.
        this._xrSessionChanged = true;
        if (!this._explicitlyStoppedRendering && !this.destroyed) {
          this.drawFrame();
        }
      },
    );
    await driver.enter(mode);
    // The instance may have been cleaned up or loaded anew while the
    // browser asked the wearer.
    if (this.destroyed || this.renderer !== renderer || this.riveFile?.xrSession !== session) {
      driver.stop(false);
      throw new XRUnavailableError("Rive: the instance changed while entering XR.");
    }
    this._xrDriver = driver;
    // The session paces the frames now.
    if (this.frameRequestId) {
      (this.runtime.cancelAnimationFrame ?? cancelAnimationFrame)(this.frameRequestId);
      this.frameRequestId = null;
    }
  }

  // Before the renderer or the file's session goes: the session's frames
  // must not reach either again.
  private stopXR(): void {
    if (this._xrDriver !== null) {
      this.pointInXR(null);
      this._xrDriver.stop(true);
      this._xrDriver = null;
    }
  }

  // In a session the canvas is not on show and hears no pointer, so what
  // the wearer points at on the panel is played to it as a mouse.
  private pointInXR(pointer: XRPanelPointer | null): void {
    const canvas = this.canvas as HTMLCanvasElement;
    const was = this._xrPointer;
    if (typeof canvas.getBoundingClientRect !== "function") {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    // A hidden canvas has no place to point at.
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const fire = (type: string, at: XRPanelPointer) =>
      canvas.dispatchEvent(
        new MouseEvent(type, {
          clientX: rect.left + at.x * rect.width,
          clientY: rect.top + at.y * rect.height,
          button: 0,
          bubbles: true,
        }),
      );
    if (pointer === null) {
      if (was !== null) {
        if (was.pressed) {
          fire("mouseup", was);
        }
        fire("mouseout", was);
      }
    } else {
      if (was === null) {
        fire("mouseover", pointer);
      }
      fire("mousemove", pointer);
      if (pointer.pressed !== (was?.pressed ?? false)) {
        fire(pointer.pressed ? "mousedown" : "mouseup", pointer);
      }
    }
    this._xrPointer = pointer;
  }

  /**
   * @experimental
   *
   * The mode `enterXR(mode)` would ask the browser for now, or null where
   * it has no immersive session or the instance was not made with
   * `xr: true`. For labeling the button that starts one.
   */
  public async xrMode(mode?: XRMode): Promise<XRMode | null> {
    const session = this.xr ? (this.riveFile?.xrSession ?? null) : null;
    return session === null ? null : xrModeFor(session, mode);
  }

  /** @experimental Ends the WebXR session `enterXR` started, if one runs. */
  public exitXR(): void {
    this._xrDriver?.exit();
  }

  /** @experimental Whether a WebXR session started by `enterXR` is running. */
  public get inXR(): boolean {
    return this._xrDriver !== null;
  }

  private scheduleRendering() {
    if (this.inXR) {
      return;
    }
    if (this.loaded && this.artboard && !this.frameRequestId) {
      if (this.runtime.requestAnimationFrame) {
        this.frameRequestId = this.runtime.requestAnimationFrame(
          this._boundDraw,
          this.renderer?.replaysOnWorker?.() === true,
        );
      } else {
        this.frameRequestId = requestAnimationFrame(this._boundDraw);
      }
    }
  }

  /**
   * Called when document.visibilitychange fires (tab change, window minimize, etc.). 
   * Cancels the rAF loop on hide and resets the time reference so that no accumulated time is
   * applied to state machines when the tab becomes visible again. This prevents state machine
   * advances with large time deltas when rAF starts up again.
   */
  private _onPageVisibilityChange(): void {
    if (document.hidden) {
      if (this.frameRequestId !== null) {
        if (this.runtime?.cancelAnimationFrame) {
          this.runtime.cancelAnimationFrame(this.frameRequestId);
        } else {
          cancelAnimationFrame(this.frameRequestId);
        }
        this.frameRequestId = null;
      }
      // Reset so the first resumed frame starts with elapsedTime === 0.
      this.lastRenderTime = 0;
    } else if (
      !this._explicitlyStoppedRendering &&
      ((this.animator?.isPlaying && this.needsNextFrame) || this._needsFrames())
    ) {
      this.scheduleRendering();
    }
  }

  /**
   * Turns on frames-per-second reporting for the runtime.
   *
   * @param fpsCallback - Called about once a second with the measured frames
   *   per second. Leave out to show the reading in a fixed box at the top
   *   right of the page.
   */
  public enableFPSCounter(fpsCallback?: FPSCallback) {
    this.runtime.enableFPSCounter(fpsCallback);
  }

  /** Turns off frames-per-second reporting. */
  public disableFPSCounter() {
    this.runtime.disableFPSCounter();
  }

  /**
   * The file's artboards, with each one's animations and state machines.
   * Decodes every artboard of a file loaded with
   * {@link RiveFileParameters.deferDecoding}.
   */
  public get contents(): RiveFileContents {
    if (!this.loaded) {
      return undefined;
    }
    const riveContents: RiveFileContents = {
      artboards: [],
    };
    for (let i = 0; i < this.file.artboardCount(); i++) {
      const artboard = this.file.artboardByIndex(i);
      const artboardContents: ArtboardContents = {
        name: artboard.name,
        animations: [],
        stateMachines: [],
      };
      for (let j = 0; j < artboard.animationCount(); j++) {
        const animation = artboard.animationByIndex(j);
        artboardContents.animations.push(animation.name);
      }
      for (let k = 0; k < artboard.stateMachineCount(); k++) {
        const stateMachine = artboard.stateMachineByIndex(k);
        const name = stateMachine.name;
        const instance = new this.runtime.StateMachineInstance(
          stateMachine,
          artboard,
        );
        const inputContents: StateMachineInputContents[] = [];
        for (let l = 0; l < instance.inputCount(); l++) {
          const input = instance.input(l);
          inputContents.push({ name: input.name, type: input.type });
        }
        artboardContents.stateMachines.push({
          name: name,
          inputs: inputContents,
        });
      }
      riveContents.artboards.push(artboardContents);
    }
    return riveContents;
  }

  /**
   * The artboard's audio volume, before the system volume is applied.
   * Setting it changes the artboard's volume.
   */
  public get volume(): number {
    if (this.artboard && this.artboard.volume !== this._volume) {
      this._volume = this.artboard.volume;
    }
    return this._volume;
  }

  public set volume(value: number) {
    this._volume = value;
    if (this.artboard) {
      this.artboard.volume = value * audioManager.systemVolume;
    }
  }

  /**
   * The width of the artboard. 0 before load, unless you've set it.
   *
   * Don't set it yourself when you use
   * {@link Rive.resizeDrawingSurfaceToCanvas} with a {@link Layout.fit} of
   * {@link Fit.Layout}: that sets it for you.
   */
  public get artboardWidth(): number {
    if (this.artboard) {
      return this.artboard.width;
    }
    return this._artboardWidth ?? 0;
  }

  public set artboardWidth(value: number) {
    this.wake();
    this._artboardWidth = value;
    if (this.artboard) {
      this.artboard.width = value;
    }
  }

  /**
   * The height of the artboard. 0 before load, unless you've set it.
   *
   * Don't set it yourself when you use
   * {@link Rive.resizeDrawingSurfaceToCanvas} with a {@link Layout.fit} of
   * {@link Fit.Layout}: that sets it for you.
   */
  public get artboardHeight(): number {
    if (this.artboard) {
      return this.artboard.height;
    }
    return this._artboardHeight ?? 0;
  }

  public set artboardHeight(value: number) {
    this.wake();
    this._artboardHeight = value;

    if (this.artboard) {
      this.artboard.height = value;
    }
  }

  /** Resets the artboard's width and height to their sizes in the file. */
  public resetArtboardSize() {
    this.wake();
    if (this.artboard) {
      this.artboard.resetArtboardSize();
      this._artboardWidth = this.artboard.width;
      this._artboardHeight = this.artboard.height;
    } else {
      // If the artboard isn't loaded, we need to reset the custom width and height
      this._artboardWidth = undefined;
      this._artboardHeight = undefined;
    }
  }

  /**
   * Canvas pixels per CSS pixel, as the runtime assumes. It scales the
   * artboard under {@link Fit.Layout}.
   * {@link Rive.resizeDrawingSurfaceToCanvas} sets it; setting it yourself
   * doesn't resize the canvas.
   */
  public get devicePixelRatioUsed(): number {
    return this._devicePixelRatioUsed;
  }

  public set devicePixelRatioUsed(value: number) {
    this.wake();
    if (value !== this._devicePixelRatioUsed) {
      this._overlayTransformDirty = true;
    }
    this._devicePixelRatioUsed = value;
    this.reportDisplayScale();
  }

  /**
   * Whether inkbleed antialiasing is in effect. WebGL2 and WebGPU only.
   * Setting it to true only works if the instance was created with
   * {@link RiveParameters.enableInkbleed}.
   *
   * @experimental
   */
  public get inkbleed(): boolean {
    return this._inkbleedCapable && this._inkbleed;
  }

  public set inkbleed(value: boolean) {
    if (!this._inkbleedCapable) {
      if (value && !Rive.inkbleedNotCapableWarned) {
        Rive.inkbleedNotCapableWarned = true;
        console.warn(
          "Rive: `inkbleed` can't be enabled on this instance. It needs `enableInkbleed: true` at construction, on @rive-app/webgl2 without `useOffscreenRenderer`.",
        );
      }
      return;
    }
    this._inkbleed = value;
    if (this.renderer) {
      this.applyInkbleed();
    }
    this._needsRedraw = true;
    this.drawFrame();
  }

  private applyInkbleed(): void {
    const enabled = this._inkbleed;
    const setInkbleed = this.renderer.setInkbleed;
    const supported =
      typeof setInkbleed === "function"
        ? setInkbleed.call(this.renderer, enabled)
        : !enabled;
    if (!supported) {
      this._inkbleedCapable = false;
      if (!Rive.inkbleedUnsupportedWarned) {
        Rive.inkbleedUnsupportedWarned = true;
        console.warn(
          "Rive: `inkbleed` is not supported by this renderer (it needs @rive-app/webgl2 without `useOffscreenRenderer`, and a canvas context with depth and stencil). Rendering without it.",
        );
      }
    }
  }

  private reportDisplayScale(): void {
    if (this.artboard) {
      this.artboard.displayScale =
        this.canvasPixelRatio * this._layout.layoutScaleFactor;
    }
  }

  /**
   * Sets the main view model instance and rebinds. The same as
   * {@link Rive.setViewModelInstance} followed by {@link Rive.bind}.
   */
  public bindViewModelInstance(viewModelInstance: ViewModelInstance | null) {
    this.wake();
    if (!viewModelInstance) {
      return;
    }
    this.setViewModelInstance(viewModelInstance);
    this.bind();
  }

  /**
   * Sets the main view model instance without rebinding. Call
   * {@link Rive.bind} to apply it. Use it with
   * {@link Rive.setGlobalViewModelInstance} to batch several changes into
   * one rebind.
   */
  public setViewModelInstance(viewModelInstance: ViewModelInstance | null) {
    this.wake();
    const runtimeInstance = viewModelInstance?.runtimeInstance;
    if (
      !this.artboard ||
      this.destroyed ||
      !viewModelInstance ||
      !runtimeInstance
    ) {
      return;
    }
    this.holdViewModelInstance(viewModelInstance, this._viewModelInstance);
    this._viewModelInstance = viewModelInstance;
    if (this.animator.stateMachines.length > 0) {
      this.animator.stateMachines.forEach((stateMachine) =>
        stateMachine.instance.setViewModelInstance(runtimeInstance),
      );
    } else {
      this.artboard.setViewModelInstance(runtimeInstance);
    }
  }

  /** Takes a reference to `next` in place of `previous`; with settling on, writes to `next` wake this instance. */
  private holdViewModelInstance(
    next: ViewModelInstance,
    previous: ViewModelInstance | null | undefined,
  ): void {
    next.internalIncrementReferenceCount();
    this.releaseViewModelInstance(previous);
    if (this._enableSettling) {
      next.internalAddWakeCallback(this._wakeFromViewModel);
    }
  }

  private releaseViewModelInstance(
    instance: ViewModelInstance | null | undefined,
  ): void {
    instance?.internalRemoveWakeCallback(this._wakeFromViewModel);
    instance?.cleanup();
  }

  /**
   * Rebinds once, applying the view model instances set since the last bind.
   * Creates and binds an instance for any view model that hasn't been set.
   */
  public bind() {
    this.wake();
    if (!this.artboard || this.destroyed) {
      return;
    }
    if (this.animator.stateMachines.length > 0) {
      this.animator.stateMachines.forEach((stateMachine) =>
        stateMachine.instance.bind(),
      );
    } else {
      this.artboard.bind();
    }
  }

  /**
   * The view model instance bound to the artboard, or `null` if none is. Set
   * by {@link RiveParameters.autoBind} or {@link Rive.bindViewModelInstance}.
   */
  public get viewModelInstance(): ViewModelInstance | null {
    return this._viewModelInstance;
  }

  /**
   * Sets or replaces the instance of a global view model, without rebinding.
   * The main instance and the other globals are kept. Call {@link Rive.bind}
   * to apply it: batch several `set*` calls and bind once, rather than
   * rebinding for each.
   *
   * @param name - The name of the global view model.
   * @param viewModelInstance - The instance to use for it.
   * @returns Whether the instance was set: `false` if the file has no global
   *   view model named `name`.
   */
  public setGlobalViewModelInstance(
    name: string,
    viewModelInstance: ViewModelInstance,
  ): boolean {
    this.wake();
    const runtimeInstance = viewModelInstance?.runtimeInstance;
    if (!this.artboard || this.destroyed || !runtimeInstance) {
      return false;
    }
    let bound = false;
    if (this.animator.stateMachines.length > 0) {
      this.animator.stateMachines.forEach((stateMachine) => {
        if (
          stateMachine.instance.setGlobalViewModelInstance(
            name,
            runtimeInstance,
          )
        ) {
          bound = true;
        }
      });
    } else {
      bound = this.artboard.setGlobalViewModelInstance(name, runtimeInstance);
    }
    if (bound) {
      this.holdViewModelInstance(
        viewModelInstance,
        this._globalViewModelInstances.get(name),
      );
      this._globalViewModelInstances.set(name, viewModelInstance);
    }
    return bound;
  }

  /**
   * The instance bound to a global view model: one set with
   * {@link Rive.setGlobalViewModelInstance}, or one created by auto-bind.
   * Never creates one.
   *
   * @param name - The name of the global view model.
   * @returns The instance, or `null` if none is bound under `name`.
   */
  public globalViewModelInstance(name: string): ViewModelInstance | null {
    const cached = this._globalViewModelInstances.get(name);
    if (cached) {
      return cached;
    }
    if (!this.artboard || this.destroyed) {
      return null;
    }
    // State machines share the artboard's data context; query the first one
    // when present (mirroring how the setter routes), otherwise the artboard.
    // This is a pure read — it returns null unless an instance was set/bound.
    const runtimeInstance =
      this.animator.stateMachines.length > 0
        ? this.animator.stateMachines[0].instance.globalViewModelInstance(name)
        : this.artboard.globalViewModelInstance(name);
    if (runtimeInstance === null) {
      return null;
    }
    const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
    createFinalization(viewModelInstance, runtimeInstance);
    this.holdViewModelInstance(viewModelInstance, undefined);
    this._globalViewModelInstances.set(name, viewModelInstance);
    return viewModelInstance;
  }

  /**
   * The names of the file's global view models, in file order, for
   * {@link Rive.setGlobalViewModelInstance} and
   * {@link Rive.globalViewModelInstance}. Empty before load.
   */
  public globalViewModelNames(): string[] {
    return this.file?.globalViewModelNames() ?? [];
  }

  /**
   * A view model of the file, by position.
   *
   * @param index - From 0 to {@link Rive.viewModelCount} - 1.
   * @returns The view model, or `null` if `index` is out of range.
   */
  public viewModelByIndex(index: number): ViewModel | null {
    const viewModel = this.file.viewModelByIndex(index);
    if (viewModel !== null) {
      return new ViewModel(viewModel);
    }
    return null;
  }

  /**
   * A view model of the file, by name.
   *
   * @param name - The name of the view model.
   * @returns The view model, or `null` if the file has none with that name.
   */
  public viewModelByName(name: string): ViewModel | null {
    return this.riveFile?.viewModelByName(name);
  }

  /** The file's enums, for enum properties. */
  public enums(): DataEnum[] {
    if (this._dataEnums === null) {
      const dataEnums = this.file.enums();
      this._dataEnums = dataEnums.map((dataEnum) => {
        return new DataEnum(dataEnum);
      });
    }
    return this._dataEnums;
  }

  /**
   * The view model assigned to the current artboard in the editor, or `null`
   * if it has none.
   */
  public defaultViewModel(): ViewModel | null {
    if (this.artboard) {
      const viewModel = this.file.defaultArtboardViewModel(this.artboard);
      if (viewModel) {
        return new ViewModel(viewModel);
      }
    }
    return null;
  }

  /**
   * An artboard of the file, for binding to an artboard property.
   *
   * @param name - The name of the artboard.
   * @returns The artboard, or `null` if the file has no artboard with that
   *   name or isn't loaded yet.
   * @deprecated Use {@link Rive.getBindableArtboard} instead, for better
   *   stability and memory management.
   */
  public getArtboard(name: string): Artboard | null {
    return this.riveFile?.getArtboard(name) ?? null;
  }

  /**
   * An artboard of the file, for binding to an artboard property.
   *
   * @param name - The name of the artboard.
   * @returns The artboard, or `null` if the file has no artboard with that
   *   name or isn't loaded yet.
   */
  public getBindableArtboard(name: string): BindableArtboard | null {
    return this.riveFile?.getBindableArtboard(name) ?? null;
  }

  /**
   * The file's default artboard, for binding to an artboard property, or
   * `null` if the file isn't loaded yet.
   */
  public getDefaultBindableArtboard(): BindableArtboard | null {
    return this.riveFile?.getDefaultBindableArtboard() ?? null;
  }

  /**
   * Clears focus in the playing state machines that have Focus nodes. Use it
   * to reset focus inside the graphic, for example when focus leaves the
   * canvas.
   */
  public clearFocus(): void {
    const playingStateMachines = this.animator.stateMachines.filter((sm) => sm.playing && sm.hasFocusNodes);
    playingStateMachines.forEach((sm) => sm.clearFocus());
  }

}

/** The type of a view model property, from {@link ViewModel.properties}. */
export enum DataType {
  /** A type this runtime doesn't recognize. */
  none = 'none',
  /** A string. */
  string = 'string',
  /** A number. */
  number = 'number',
  /** A boolean. */
  boolean = 'boolean',
  /** A color. */
  color = 'color',
  /** A list of view model instances. */
  list = 'list',
  /** An enum. The property's `enumName` names which one. */
  enumType = 'enumType',
  /** A trigger. */
  trigger = 'trigger',
  /** A nested view model instance. */
  viewModel = 'viewModel',
  /** An integer. */
  integer = 'integer',
  /** The index of the item in its list. */
  listIndex = 'listIndex',
  /** An image. */
  image = 'image',
  /** An artboard. */
  artboard = 'artboard',
}

/**
 * A view model of a file: the template that view model instances are created
 * from. Get one with {@link Rive.viewModelByName} or
 * {@link Rive.defaultViewModel}.
 */
export class ViewModel {
  private _viewModel: rc.ViewModel;

  /** @internal View models come from a {@link Rive} or {@link RiveFile}. */
  constructor(viewModel: rc.ViewModel) {
    this._viewModel = viewModel;
  }

  /** The number of instances of the view model saved in the file. */
  public get instanceCount(): number {
    return this._viewModel.instanceCount;
  }

  /** The view model's name. */
  public get name(): string {
    return this._viewModel.name;
  }

  /**
   * A copy of an instance saved in the file, by position.
   *
   * @param index - From 0 to {@link ViewModel.instanceCount} - 1.
   * @returns A new copy each call, or `null` if `index` is out of range.
   */
  public instanceByIndex(index: number): ViewModelInstance | null {
    const instance = this._viewModel.instanceByIndex(index);
    if (instance !== null) {
      const viewModelInstance = new ViewModelInstance(instance, null);
      createFinalization(viewModelInstance, instance);
      return viewModelInstance;
    }
    return null;
  }

  /**
   * A copy of an instance saved in the file, by name.
   *
   * @param name - The instance's name.
   * @returns A new copy each call, or `null` if the view model has no
   *   instance with that name.
   */
  public instanceByName(name: string): ViewModelInstance | null {
    const instance = this._viewModel.instanceByName(name);
    if (instance !== null) {
      const viewModelInstance = new ViewModelInstance(instance, null);
      createFinalization(viewModelInstance, instance);
      return viewModelInstance;
    }
    return null;
  }

  /**
   * A copy of the view model's default instance, as set in the editor. If it
   * has none, a new instance with default values. Returns a new copy each
   * call.
   */
  public defaultInstance(): ViewModelInstance | null {
    const runtimeInstance = this._viewModel.defaultInstance();
    if (runtimeInstance !== null) {
      const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
      createFinalization(viewModelInstance, runtimeInstance);
      return viewModelInstance;
    }
    return null;
  }

  /**
   * A new instance of the view model, with each property at its type's
   * default value, such as `0` or `""`.
   */
  public instance(): ViewModelInstance {
    const runtimeInstance = this._viewModel.instance();
    if (runtimeInstance !== null) {
      const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
      createFinalization(viewModelInstance, runtimeInstance);
      return viewModelInstance;
    }
    return null;
  }

  /** The name and type of each of the view model's properties. */
  public get properties(): rc.ViewModelProperty[] {
    return this._viewModel.getProperties();
  }

  /** The names of the instances of the view model saved in the file. */
  public get instanceNames(): string[] {
    return this._viewModel.getInstanceNames();
  }
}

/** An enum of a file, the set of values an enum property can take. */
export class DataEnum {
  private _dataEnum: rc.DataEnum;

  /** @internal Enums come from {@link Rive.enums}. */
  constructor(dataEnum: rc.DataEnum) {
    this._dataEnum = dataEnum;
  }

  /** The enum's name. */
  public get name(): string {
    return this._dataEnum.name;
  }

  /** The enum's values, in order. */
  public get values(): string[] {
    return this._dataEnum.values;
  }
}

enum PropertyType {
  Number = "number",
  String = "string",
  Boolean = "boolean",
  Color = "color",
  Trigger = "trigger",
  Enum = "enum",
  List = "list",
  Image = "image",
  Font = "font",
  Artboard = "artboard",
}

/**
 * An instance of a view model: the values that are bound to the artboard.
 * Get and set its properties by name or path, and listen for changes.
 *
 * @example
 * ```ts
 * const vmi = rive.viewModelInstance;
 * vmi.number("settings/volume").value = 0.5;
 * vmi.string("title").on((value) => console.log(value));
 * vmi.trigger("reset").trigger();
 * ```
 */
export class ViewModelInstance {
  private _runtimeInstance: rc.ViewModelInstance | null;

  private _parents: ViewModelInstance[] = [];

  private _children: ViewModelInstance[] = [];

  private _viewModelInstances: Map<string, ViewModelInstance> = new Map();

  private _propertiesWithCallbacks: ViewModelInstanceValue[] = [];

  private _referenceCount = 0;

  // One per Rive instance this is bound to as its main or a global instance,
  // with how many of that instance's slots hold this.
  private _wakeCallbacks: Map<() => void, number> | null = null;

  /** @internal Whether cleanup also releases the native instance. */
  public selfUnref: boolean = false;

  /** @internal Instances come from a {@link ViewModel} or a {@link Rive}. */
  constructor(
    runtimeInstance: rc.ViewModelInstance,
    parent: ViewModelInstance | null,
  ) {
    this._runtimeInstance = runtimeInstance;
    if (parent !== null) {
      this._parents.push(parent);
    }
  }

  /** @internal The native instance. */
  public get runtimeInstance(): rc.ViewModelInstance | null {
    return this._runtimeInstance;
  }

  /** @internal The native instance. */
  public get nativeInstance(): rc.ViewModelInstance | null {
    return this._runtimeInstance;
  }

  /** @internal Reports changed properties to their `on()` callbacks. */
  public handleCallbacks() {
    if (this._propertiesWithCallbacks.length !== 0) {
      this._propertiesWithCallbacks.forEach((property) => {
        property.handleCallbacks();
      });
      this._propertiesWithCallbacks.forEach((property) => {
        property.clearChanges();
      });
    }
    this._children.forEach((child) => child.handleCallbacks());
  }

  /** @internal Registers a Rive instance to wake when this changes. */
  public internalAddWakeCallback(callback: () => void) {
    if (!this._wakeCallbacks) {
      this._wakeCallbacks = new Map();
    }
    this._wakeCallbacks.set(
      callback,
      (this._wakeCallbacks.get(callback) ?? 0) + 1,
    );
  }

  /** @internal Undoes {@link ViewModelInstance.internalAddWakeCallback}. */
  public internalRemoveWakeCallback(callback: () => void) {
    const count = this._wakeCallbacks?.get(callback);
    if (count === undefined) {
      return;
    }
    if (count > 1) {
      this._wakeCallbacks!.set(callback, count - 1);
    } else {
      this._wakeCallbacks!.delete(callback);
    }
  }

  /**
   * @internal Wakes every Rive instance this is bound to, directly or through
   * any parent.
   */
  public internalWake() {
    // Only an instance with settling on has anything to wake, including one
    // mid-frame that hasn't settled yet.
    if (settlingEnabledInstanceCount > 0) {
      this.wakeOwners(new Set());
    }
  }

  private wakeOwners(visited: Set<ViewModelInstance>) {
    if (visited.has(this)) {
      return;
    }
    visited.add(this);
    this._wakeCallbacks?.forEach((_count, callback) => callback());
    // Walks the parent chain and wakes all Rive instance owners of that instance
    this._parents.forEach((parent) => parent.wakeOwners(visited));
  }

  /** @internal Records an instance this one is nested in. */
  public addParent(parent: ViewModelInstance) {
    if (!this._parents.includes(parent)) {
      this._parents.push(parent);
      if (
        this._propertiesWithCallbacks.length > 0 ||
        this._children.length > 0
      ) {
        parent.addToViewModelCallbacks(this);
      }
    }
  }

  /** @internal Undoes {@link ViewModelInstance.addParent}. */
  public removeParent(parent: ViewModelInstance) {
    const index = this._parents.indexOf(parent);
    if (index !== -1) {
      const parent = this._parents[index];
      parent.removeFromViewModelCallbacks(this);
      this._parents.splice(index, 1);
    }
  }

  /** @internal Tracks a property that has `on()` callbacks. */
  public addToPropertyCallbacks(property: ViewModelInstanceValue) {
    if (!this._propertiesWithCallbacks.includes(property)) {
      this._propertiesWithCallbacks.push(property);
      if (this._propertiesWithCallbacks.length > 0) {
        this._parents.forEach((parent) => {
          parent.addToViewModelCallbacks(this);
        });
      }
    }
  }

  /** @internal Undoes {@link ViewModelInstance.addToPropertyCallbacks}. */
  public removeFromPropertyCallbacks(property: ViewModelInstanceValue) {
    if (this._propertiesWithCallbacks.includes(property)) {
      this._propertiesWithCallbacks = this._propertiesWithCallbacks.filter(
        (prop) => prop !== property,
      );
      if (
        this._children.length === 0 &&
        this._propertiesWithCallbacks.length === 0
      ) {
        this._parents.forEach((parent) => {
          parent.removeFromViewModelCallbacks(this);
        });
      }
    }
  }

  /** @internal Tracks a nested instance that has `on()` callbacks. */
  public addToViewModelCallbacks(instance: ViewModelInstance) {
    if (!this._children.includes(instance)) {
      this._children.push(instance);
      this._parents.forEach((parent) => {
        parent.addToViewModelCallbacks(this);
      });
    }
  }

  /** @internal Undoes {@link ViewModelInstance.addToViewModelCallbacks}. */
  public removeFromViewModelCallbacks(instance: ViewModelInstance) {
    if (this._children.includes(instance)) {
      this._children = this._children.filter((child) => child !== instance);
      if (
        this._children.length === 0 &&
        this._propertiesWithCallbacks.length === 0
      ) {
        this._parents.forEach((parent) => {
          parent.removeFromViewModelCallbacks(this);
        });
      }
    }
  }

  private clearCallbacks() {
    this._propertiesWithCallbacks.forEach((property) => {
      property.clearCallbacks();
    });
  }

  private propertyFromPath(
    path: string,
    type: PropertyType,
  ): ViewModelInstanceValue | null {
    const pathSegments = path.split("/");
    return this.propertyFromPathSegments(pathSegments, 0, type);
  }

  private viewModelFromPathSegments(
    pathSegments: string[],
    index: number,
  ): ViewModelInstance | null {
    const viewModelInstance = this.internalViewModelInstance(
      pathSegments[index],
    );
    if (viewModelInstance !== null) {
      if (index == pathSegments.length - 1) {
        return viewModelInstance;
      } else {
        return viewModelInstance.viewModelFromPathSegments(
          pathSegments,
          index++,
        );
      }
    }
    return null;
  }

  private propertyFromPathSegments(
    pathSegments: string[],
    index: number,
    type: PropertyType,
  ): ViewModelInstanceValue | null {
    if (index < pathSegments.length - 1) {
      const viewModelInstance = this.internalViewModelInstance(
        pathSegments[index],
      );
      if (viewModelInstance !== null) {
        return viewModelInstance.propertyFromPathSegments(
          pathSegments,
          index + 1,
          type,
        );
      } else {
        return null;
      }
    }
    let instance: rc.ViewModelInstanceValue | null = null;
    switch (type) {
      case PropertyType.Number:
        instance = this._runtimeInstance?.number(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceNumber(
            instance as rc.ViewModelInstanceNumber,
            this,
          );
        }
        break;
      case PropertyType.String:
        instance = this._runtimeInstance?.string(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceString(
            instance as rc.ViewModelInstanceString,
            this,
          );
        }
        break;
      case PropertyType.Boolean:
        instance = this._runtimeInstance?.boolean(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceBoolean(
            instance as rc.ViewModelInstanceBoolean,
            this,
          );
        }
        break;
      case PropertyType.Color:
        instance = this._runtimeInstance?.color(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceColor(
            instance as rc.ViewModelInstanceColor,
            this,
          );
        }
        break;
      case PropertyType.Trigger:
        instance = this._runtimeInstance?.trigger(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceTrigger(
            instance as rc.ViewModelInstanceTrigger,
            this,
          );
        }
        break;
      case PropertyType.Enum:
        instance = this._runtimeInstance?.enum(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceEnum(
            instance as rc.ViewModelInstanceEnum,
            this,
          );
        }
        break;
      case PropertyType.List:
        instance = this._runtimeInstance?.list(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceList(
            instance as rc.ViewModelInstanceList,
            this,
          );
        }
        break;
      case PropertyType.Image:
        instance = this._runtimeInstance?.image(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceAssetImage(
            instance as rc.ViewModelInstanceAssetImage,
            this,
          );
        }
        break;
      case PropertyType.Font:
        instance = this._runtimeInstance?.font(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceAssetFont(
            instance as rc.ViewModelInstanceAssetFont,
            this,
          );
        }
        break;
      case PropertyType.Artboard:
        instance = this._runtimeInstance?.artboard(pathSegments[index]) ?? null;
        if (instance !== null) {
          return new ViewModelInstanceArtboard(
            instance as rc.ViewModelInstanceArtboard,
            this,
          );
        }
        break;
    }
    return null;
  }

  private internalViewModelInstance(name: string): ViewModelInstance | null {
    if (this._viewModelInstances.has(name)) {
      return this._viewModelInstances.get(name)!;
    }
    const viewModelRuntimeInstance = this._runtimeInstance?.viewModel(name);
    if (viewModelRuntimeInstance !== null) {
      const viewModelInstance = new ViewModelInstance(
        viewModelRuntimeInstance!,
        this,
      );
      createFinalization(viewModelInstance, viewModelRuntimeInstance);
      viewModelInstance.internalIncrementReferenceCount();
      this._viewModelInstances.set(name, viewModelInstance);
      return viewModelInstance;
    }
    return null;
  }

  /**
   * The number property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"settings/volume"`.
   * @returns The property, or `null` if there's no number property at `path`.
   */
  public number(path: string): ViewModelInstanceNumber | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Number,
    );
    return viewmodelInstanceValue as ViewModelInstanceNumber;
  }

  /**
   * The string property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"settings/title"`.
   * @returns The property, or `null` if there's no string property at `path`.
   */
  public string(path: string): ViewModelInstanceString | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.String,
    );
    return viewmodelInstanceValue as ViewModelInstanceString | null;
  }

  /**
   * The boolean property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"settings/muted"`.
   * @returns The property, or `null` if there's no boolean property at `path`.
   */
  public boolean(path: string): ViewModelInstanceBoolean | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Boolean,
    );
    return viewmodelInstanceValue as ViewModelInstanceBoolean | null;
  }

  /**
   * The color property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"theme/background"`.
   * @returns The property, or `null` if there's no color property at `path`.
   */
  public color(path: string): ViewModelInstanceColor | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Color,
    );
    return viewmodelInstanceValue as ViewModelInstanceColor | null;
  }

  /**
   * The trigger property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"player/jump"`.
   * @returns The property, or `null` if there's no trigger property at `path`.
   */
  public trigger(path: string): ViewModelInstanceTrigger | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Trigger,
    );
    return viewmodelInstanceValue as ViewModelInstanceTrigger | null;
  }

  /**
   * The enum property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"settings/difficulty"`.
   * @returns The property, or `null` if there's no enum property at `path`.
   */
  public enum(path: string): ViewModelInstanceEnum | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Enum,
    );
    return viewmodelInstanceValue as ViewModelInstanceEnum | null;
  }

  /**
   * The list property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"inventory/items"`.
   * @returns The property, or `null` if there's no list property at `path`.
   */
  public list(path: string): ViewModelInstanceList | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.List,
    );
    return viewmodelInstanceValue as ViewModelInstanceList | null;
  }

  /**
   * The image property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"profile/avatar"`.
   * @returns The property, or `null` if there's no image property at `path`.
   */
  public image(path: string): ViewModelInstanceAssetImage | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Image,
    );
    return viewmodelInstanceValue as ViewModelInstanceAssetImage | null;
  }

  /**
   * The font property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"theme/headingFont"`.
   * @returns The property, or `null` if there's no font property at `path`.
   */
  public font(path: string): ViewModelInstanceAssetFont | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Font,
    );
    return viewmodelInstanceValue as ViewModelInstanceAssetFont | null;
  }

  /**
   * The artboard property at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"screens/current"`.
   * @returns The property, or `null` if there's no artboard property at
   *   `path`.
   */
  public artboard(path: string): ViewModelInstanceArtboard | null {
    const viewmodelInstanceValue = this.propertyFromPath(
      path,
      PropertyType.Artboard,
    );
    return viewmodelInstanceValue as ViewModelInstanceArtboard | null;
  }

  /**
   * The nested view model instance at `path`.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"player/stats"`.
   * @returns The instance, or `null` if there's no view model property at
   *   `path`.
   */
  public viewModel(path: string): ViewModelInstance | null {
    const pathSegments = path.split("/");
    const parentViewModelInstance =
      pathSegments.length > 1
        ? this.viewModelFromPathSegments(
            pathSegments.slice(0, pathSegments.length - 1),
            0,
          )
        : this;
    if (parentViewModelInstance != null) {
      return parentViewModelInstance.internalViewModelInstance(
        pathSegments[pathSegments.length - 1],
      );
    }
    return null;
  }

  /** @internal Replaces a direct child view model instance. */
  public internalReplaceViewModel(
    name: string,
    value: ViewModelInstance,
  ): boolean {
    if (value.runtimeInstance !== null) {
      const result =
        this._runtimeInstance?.replaceViewModel(name, value.runtimeInstance!) ||
        false;
      if (result) {
        value.internalIncrementReferenceCount();
        const oldInstance = this.internalViewModelInstance(name);
        if (oldInstance !== null) {
          oldInstance.removeParent(this);
          if (this._children.includes(oldInstance)) {
            this._children = this._children.filter(
              (child) => child !== oldInstance,
            );
          }
          oldInstance.cleanup();
        }
        this._viewModelInstances.set(name, value);
        value.addParent(this);
      }
      return result;
    }
    return false;
  }

  /**
   * Replaces the nested view model instance at `path` with another instance.
   *
   * @param path - The property's name, or a `/`-separated path through nested
   *   view model instances: `"player/stats"`.
   * @param value - The instance to put in its place. It can be an instance of
   *   any view model. Relative bindings find their properties in it by name;
   *   other bindings by position in the view model, so with a different view
   *   model they can bind to a different property. Bindings that don't
   *   resolve are left unbound.
   * @returns Whether the instance was replaced: `false` if there's no view
   *   model property at `path`.
   */
  public replaceViewModel(path: string, value: ViewModelInstance): boolean {
    this.internalWake();
    const pathSegments = path.split("/");
    const viewModelInstance =
      pathSegments.length > 1
        ? this.viewModelFromPathSegments(
            pathSegments.slice(0, pathSegments.length - 1),
            0,
          )
        : this;
    return (
      viewModelInstance?.internalReplaceViewModel(
        pathSegments[pathSegments.length - 1],
        value,
      ) ?? false
    );
  }

  /**
   * Adds a reference to the instance. Use it to keep the instance alive after
   * the file that owns it is cleaned up, and call
   * {@link ViewModelInstance.decrementReferenceCount} when you're done.
   */
  public incrementReferenceCount() {
    this._referenceCount++;
    this._runtimeInstance?.incrementReferenceCount();
  }

  /**
   * Removes a reference added with
   * {@link ViewModelInstance.incrementReferenceCount}.
   */
  public decrementReferenceCount() {
    this._referenceCount--;
    this._runtimeInstance?.decrementReferenceCount();
  }

  /**
   * The name and type of each of the instance's properties. Empty after
   * {@link ViewModelInstance.cleanup}.
   */
  public get properties(): rc.ViewModelProperty[] {
    return (
      this._runtimeInstance?.getProperties().map((prop) => ({ ...prop })) || []
    );
  }

  /** The name of the view model this instance was created from. */
  public get viewModelName(): string {
    return this._runtimeInstance?.getViewModelName() ?? "";
  }

  /** @internal Counts a reference held by the runtime's own JS objects. */
  public internalIncrementReferenceCount() {
    this._referenceCount++;
  }

  /**
   * Drops a reference to the instance. Once none are left, removes every
   * `on()` callback and releases the instance and its nested instances. Their
   * properties can't be used after that.
   */
  public cleanup() {
    this._referenceCount--;
    if (this._referenceCount <= 0) {
      if (this.selfUnref) {
        this._runtimeInstance?.unref();
      }
      this._runtimeInstance = null;
      this.clearCallbacks();
      this._propertiesWithCallbacks = [];
      this._viewModelInstances.forEach((value) => {
        value.cleanup();
      });
      this._viewModelInstances.clear();
      const children = [...this._children];
      this._children.length = 0;
      const parents = [...this._parents];
      this._parents.length = 0;
      children.forEach((child) => {
        child.removeParent(this);
      });
      parents.forEach((parent) => {
        parent.removeFromViewModelCallbacks(this);
      });
    }
  }
}

/**
 * A property of a view model instance. Each property type has its own
 * subclass, from accessors such as {@link ViewModelInstance.number}.
 */
export class ViewModelInstanceValue {
  protected _parentViewModel: ViewModelInstance;
  protected callbacks: EventCallback[] = [];
  protected _viewModelInstanceValue: rc.ViewModelInstanceValue;
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceValue, parent: ViewModelInstance) {
    this._viewModelInstanceValue = instance;
    this._parentViewModel = parent;
  }

  /**
   * Calls `callback` when the property changes, after the artboard advances:
   * once per frame, and also right after pointer input. Value properties pass
   * the new value. Triggers, lists, images, fonts and artboards pass nothing.
   *
   * @param callback - Called with the new value, if the property has one.
   */
  public on(callback: EventCallback) {
    // Since we don't clean the changed flag for properties that don't have listeners,
    // we clean it the first time we add a listener to it
    if (this.callbacks.length === 0) {
      this._viewModelInstanceValue.clearChanges();
    }
    if (!this.callbacks.includes(callback)) {
      this.callbacks.push(callback);
      this._parentViewModel.addToPropertyCallbacks(this);
    }
  }
  /**
   * Removes a callback added with {@link ViewModelInstanceValue.on}.
   *
   * @param callback - The callback to remove. Leave out to remove them all.
   */
  public off(callback?: EventCallback) {
    if (!callback) {
      this.callbacks.length = 0;
    } else {
      this.callbacks = this.callbacks.filter((cb) => cb !== callback);
    }
    if (this.callbacks.length === 0) {
      this._parentViewModel.removeFromPropertyCallbacks(this);
    }
  }
  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {}

  /** Wakes every Rive instance the owning view model instance is bound to. */
  protected wakeOwners() {
    this._parentViewModel.internalWake();
  }

  /** @internal Calls the `on()` callbacks if the value changed. */
  public handleCallbacks() {
    if (this._viewModelInstanceValue.hasChanged) {
      this.callbacks.forEach((callback) => {
        this.internalHandleCallback(callback);
      });
    }
  }

  /** @internal Clears the native changed flag. */
  public clearChanges() {
    this._viewModelInstanceValue.clearChanges();
  }

  /** @internal Drops every `on()` callback. */
  public clearCallbacks() {
    this.callbacks.length = 0;
  }

  /** The property's name. */
  public get name() {
    return this._viewModelInstanceValue.name;
  }
}

/** A string property of a view model instance. */
export class ViewModelInstanceString extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceString, parent: ViewModelInstance) {
    super(instance, parent);
  }

  /** The property's value. */
  public get value(): string {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceString).value;
  }

  public set value(val: string) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceString).value = val;
  }
  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback(this.value);
  }
}

/** A number property of a view model instance. */
export class ViewModelInstanceNumber extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceNumber, parent: ViewModelInstance) {
    super(instance, parent);
  }

  /** The property's value. */
  public get value(): number {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceNumber).value;
  }

  public set value(val: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceNumber).value = val;
  }
  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback(this.value);
  }
}

/** A boolean property of a view model instance. */
export class ViewModelInstanceBoolean extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(
    instance: rc.ViewModelInstanceBoolean,
    parent: ViewModelInstance,
  ) {
    super(instance, parent);
  }

  /** The property's value. */
  public get value(): boolean {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceBoolean).value;
  }

  public set value(val: boolean) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceBoolean).value = val;
  }
  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback(this.value);
  }
}

/** A trigger property of a view model instance. */
export class ViewModelInstanceTrigger extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(
    instance: rc.ViewModelInstanceTrigger,
    parent: ViewModelInstance,
  ) {
    super(instance, parent);
  }

  /** Fires the trigger. */
  public trigger(): void {
    this.wakeOwners();
    return (
      this._viewModelInstanceValue as rc.ViewModelInstanceTrigger
    ).trigger();
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback();
  }
}

/** An enum property of a view model instance. */
export class ViewModelInstanceEnum extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceEnum, parent: ViewModelInstance) {
    super(instance, parent);
  }

  /**
   * The name of the property's value. Setting a name that isn't one of
   * {@link ViewModelInstanceEnum.values} does nothing.
   */
  public get value(): string {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceEnum).value;
  }

  public set value(val: string) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceEnum).value = val;
  }

  /**
   * The position of the property's value in
   * {@link ViewModelInstanceEnum.values}. Setting an index out of range does
   * nothing.
   */
  public set valueIndex(val: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceEnum).valueIndex = val;
  }

  public get valueIndex(): number {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceEnum)
      .valueIndex;
  }

  /** The values the property can take, in order. */
  public get values(): string[] {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceEnum).values;
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback(this.value);
  }
}

/** A list property of a view model instance: a list of view model instances. */
export class ViewModelInstanceList extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceList, parent: ViewModelInstance) {
    super(instance, parent);
  }

  /** The number of instances in the list. */
  public get length(): number {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceList).size;
  }

  /**
   * Adds an instance to the end of the list.
   *
   * @param instance - The instance to add.
   */
  public addInstance(instance: ViewModelInstance) {
    this.wakeOwners();
    if (instance.runtimeInstance != null) {
      (this._viewModelInstanceValue as rc.ViewModelInstanceList).addInstance(
        instance.runtimeInstance!,
      );
      instance.addParent(this._parentViewModel);
    }
  }

  /**
   * Inserts an instance into the list.
   *
   * @param instance - The instance to add.
   * @param index - Where to insert it, from 0 to
   *   {@link ViewModelInstanceList.length}.
   * @returns Whether it was added: `false` if `index` is out of range.
   */
  public addInstanceAt(instance: ViewModelInstance, index: number): boolean {
    this.wakeOwners();
    if (instance.runtimeInstance != null) {
      if (
        (
          this._viewModelInstanceValue as rc.ViewModelInstanceList
        ).addInstanceAt(instance.runtimeInstance!, index)
      ) {
        instance.addParent(this._parentViewModel);
        return true;
      }
    }
    return false;
  }

  /**
   * Removes an instance from the list.
   *
   * @param instance - The instance to remove.
   */
  public removeInstance(instance: ViewModelInstance) {
    this.wakeOwners();
    if (instance.runtimeInstance != null) {
      (this._viewModelInstanceValue as rc.ViewModelInstanceList).removeInstance(
        instance.runtimeInstance!,
      );
      instance.removeParent(this._parentViewModel);
    }
  }

  /**
   * Removes the instance at a position in the list. Does nothing if `index`
   * is out of range.
   *
   * @param index - From 0 to {@link ViewModelInstanceList.length} - 1.
   */
  public removeInstanceAt(index: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceList).removeInstanceAt(
      index,
    );
  }

  /**
   * The instance at a position in the list.
   *
   * @param index - From 0 to {@link ViewModelInstanceList.length} - 1.
   * @returns The instance, or `null` if `index` is out of range.
   */
  public instanceAt(index: number): ViewModelInstance | null {
    const runtimeInstance = (
      this._viewModelInstanceValue as rc.ViewModelInstanceList
    ).instanceAt(index);
    if (runtimeInstance != null) {
      const viewModelInstance = new ViewModelInstance(
        runtimeInstance,
        this._parentViewModel,
      );
      createFinalization(viewModelInstance, runtimeInstance);
      return viewModelInstance;
    }
    return null;
  }

  /**
   * Swaps two instances in the list. Does nothing if either index is out of
   * range.
   *
   * @param a - The position of the first instance.
   * @param b - The position of the second instance.
   */
  public swap(a: number, b: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceList).swap(a, b);
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback();
  }
}

/**
 * A color property of a view model instance. Channels are integers from 0 to
 * 255.
 */
export class ViewModelInstanceColor extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceColor, parent: ViewModelInstance) {
    super(instance, parent);
  }

  /** The property's value as a 32-bit ARGB integer (`0xAARRGGBB`). */
  public get value(): number {
    return (this._viewModelInstanceValue as rc.ViewModelInstanceColor).value;
  }

  public set value(val: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).value = val;
  }

  /**
   * Sets the color, keeping its alpha.
   *
   * @param r - Red.
   * @param g - Green.
   * @param b - Blue.
   */
  public rgb(r: number, g: number, b: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).rgb(r, g, b);
  }

  /**
   * Sets the color and its alpha.
   *
   * @param r - Red.
   * @param g - Green.
   * @param b - Blue.
   * @param a - Alpha.
   */
  public rgba(r: number, g: number, b: number, a: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).argb(
      a,
      r,
      g,
      b,
    );
  }

  /**
   * Sets the color and its alpha, alpha first.
   *
   * @param a - Alpha.
   * @param r - Red.
   * @param g - Green.
   * @param b - Blue.
   */
  public argb(a: number, r: number, g: number, b: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).argb(
      a,
      r,
      g,
      b,
    );
  }

  /**
   * Sets the alpha, keeping the color.
   *
   * @param a - Alpha, from 0 to 255.
   */
  public alpha(a: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).alpha(a);
  }

  /**
   * Sets the alpha as an opacity, keeping the color.
   *
   * @param o - Opacity, from 0 to 1. Values outside the range are clamped.
   */
  public opacity(o: number) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceColor).alpha(
      Math.round(Math.max(0, Math.min(1, o)) * 255),
    );
  }
  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback(this.value);
  }
}

/** An image property of a view model instance. */
export class ViewModelInstanceAssetImage extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(
    instance: rc.ViewModelInstanceAssetImage,
    root: ViewModelInstance,
  ) {
    super(instance, root);
  }

  /**
   * The property's image. Set-only. Decode one with {@link decodeImage}, or
   * set `null` to clear it.
   */
  public set value(image: rc.Image | null) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceAssetImage).value(
      image?.nativeImage ?? null,
    );
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback();
  }
}

/** A font property of a view model instance. */
export class ViewModelInstanceAssetFont extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(
    instance: rc.ViewModelInstanceAssetFont,
    root: ViewModelInstance,
  ) {
    super(instance, root);
  }

  /**
   * The property's font. Set-only. Decode one with {@link decodeFont}, or set
   * `null` to clear it.
   */
  public set value(font: rc.Font | null) {
    this.wakeOwners();
    (this._viewModelInstanceValue as rc.ViewModelInstanceAssetFont).value(
      font?.nativeFont ?? null,
    );
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback();
  }
}

/** An artboard property of a view model instance. */
export class ViewModelInstanceArtboard extends ViewModelInstanceValue {
  /** @internal Properties come from {@link ViewModelInstance} accessors. */
  constructor(instance: rc.ViewModelInstanceArtboard, root: ViewModelInstance) {
    super(instance, root);
  }

  /**
   * The property's artboard. Set-only. Get one with
   * {@link Rive.getBindableArtboard}.
   */
  public set value(artboard: BaseArtboard | null) {
    this.wakeOwners();
    let bindableArtboard: BindableArtboard;
    if (artboard.isBindableArtboard) {
      bindableArtboard = artboard as BindableArtboard;
    } else {
      bindableArtboard = (
        artboard as Artboard
      ).file.internalBindableArtboardFromArtboard(
        (artboard as Artboard).nativeArtboard,
      );
    }
    (this._viewModelInstanceValue as rc.ViewModelInstanceArtboard).value(
      bindableArtboard?.nativeArtboard ?? null,
    );
    if (bindableArtboard?.nativeViewModel) {
      (
        this._viewModelInstanceValue as rc.ViewModelInstanceArtboard
      ).viewModelInstance(bindableArtboard?.nativeViewModel ?? null);
    }
  }

  /** @internal Calls `callback` with the new value. */
  public internalHandleCallback(callback: Function) {
    callback();
  }
}

/**
 * Contents of a state machine input
 */
interface StateMachineInputContents {
  name: string;
  type: StateMachineInputType;
  initialValue?: boolean | number;
}

/**
 * Contents of a state machine
 */
interface StateMachineContents {
  name: string;
  inputs: StateMachineInputContents[];
}

/**
 * Contents of an artboard
 */
interface ArtboardContents {
  animations: string[];
  stateMachines: StateMachineContents[];
  name: string;
}

/**
 * contents of a Rive file
 */
interface RiveFileContents {
  artboards?: ArtboardContents[];
}

// Loads Rive data from a URI via fetch.
const loadRiveFile = async (src: string): Promise<ArrayBuffer> => {
  const req = new Request(src);
  const res = await fetch(req);
  if (!res.ok) {
    throw new Error(`Failed to fetch the Rive file: HTTP ${res.status}`);
  }
  const buffer = await res.arrayBuffer();
  return buffer;
};

// #endregion

// #region utility functions

/*
 * Utility function to ensure an object is a string array
 */
const mapToStringArray = (obj?: string[] | string | undefined): string[] => {
  if (typeof obj === "string") {
    return [obj];
  } else if (obj instanceof Array) {
    return obj;
  }
  // If obj is undefined, return empty array
  return [];
};

// #endregion

// #region testing utilities

/** @internal Internals exported for the runtime's own tests. */
export const Testing = {
  EventManager: EventManager,
  TaskQueueManager: TaskQueueManager,
};

// #endregion

// #region asset loaders

/**
 * Decodes bytes into an audio asset.
 *
 * Be sure to call `.unref()` on the audio once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
export const decodeAudio = async (
  bytes: Uint8Array,
): Promise<AudioWrapper> => {
  const decodedPromise = new Promise<rc.Audio>((resolve) =>
    RuntimeLoader.getInstance((rive: rc.RiveCanvas): void => {
      rive.decodeAudio(bytes, resolve, null);
    }),
  );
  const audio: rc.Audio = await decodedPromise;
  const audioWrapper = new AudioWrapper(audio);
  finalizationRegistry.register(audioWrapper, audio);
  return audioWrapper;
};

/**
 * Decodes bytes into an image.
 *
 * Resolves with the image straight away, so it can be handed to an asset at
 * once; it draws once the browser has decoded it. Await `image.decoded` to
 * know when that happens: it resolves once the image is decoded, and rejects
 * with an `Error` when the bytes are not an image the browser can decode.
 *
 * Be sure to call `.unref()` on the image once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
export const decodeImage = async (
  bytes: Uint8Array,
): Promise<ImageWrapper> => {
  // Immediate-typed on purpose, even for deferred files: the recorder routes
  // images it didn't make through the session's ForeignImageRegistry at draw,
  // so callers never need to know which mode their file imported in.
  // Only the length, so a decoded image doesn't keep its bytes alive.
  const byteLength = bytes.length;
  let finish: (ok: boolean) => void = () => {};
  const decoded = new Promise<void>((resolve, reject) => {
    finish = (ok) =>
      ok
        ? resolve()
        : reject(
            new Error(
              `[Rive] decodeImage could not decode the image (${byteLength} bytes)`,
            ),
          );
  });
  // Awaiting `decoded` is optional, so a rejection nobody awaits stays quiet.
  decoded.catch(() => {});
  const image = await new Promise<rc.Image>((resolve) =>
    RuntimeLoader.getInstance((rive: rc.RiveCanvas): void => {
      rive.decodeImage(bytes, resolve, null, finish);
    }),
  );
  const imageWrapper = new ImageWrapper(image, decoded);
  finalizationRegistry.register(imageWrapper, image);
  return imageWrapper;
};

/**
 * Decodes bytes into a font.
 *
 * Be sure to call `.unref()` on the font once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
export const decodeFont = async (
  bytes: Uint8Array,
): Promise<FontWrapper> => {
  const decodedPromise = new Promise<rc.Font>((resolve) =>
    RuntimeLoader.getInstance((rive: rc.RiveCanvas): void => {
      rive.decodeFont(bytes, resolve, null);
    }),
  );
  const font: rc.Font = await decodedPromise;
  const fontWrapper = new FontWrapper(font);
  finalizationRegistry.register(fontWrapper, font);
  return fontWrapper;
};

// #endregion
