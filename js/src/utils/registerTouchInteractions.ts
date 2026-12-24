import * as rc from "../rive_advanced.mjs";
import { WheelMomentumDetector } from "./wheelMomentum";

// A detented wheel reports lines; the runtime wants pixels.
const PIXELS_PER_LINE = 16;
// ScrollPhase.update and ScrollPhase.momentum. The DOM reports no gesture
// phase, so the runtime closes the gesture once it goes quiet.
const SCROLL_PHASE_UPDATE = 1;
const SCROLL_PHASE_MOMENTUM = 3;

export interface TouchInteractionsParams {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  artboard: rc.Artboard;
  stateMachines: rc.StateMachineInstance[];
  renderer: rc.Renderer;
  rive: rc.RiveCanvas;
  fit: rc.Fit;
  alignment: rc.Alignment;
  isTouchScrollEnabled?: boolean;
  dispatchPointerExit?: boolean;
  enableMultiTouch?: boolean;
  enablePointerLock?: boolean;
  layoutScaleFactor?: number;
  // Handles advancing the state machine and draining events/view model property callbacks, applicable to certain pointer interactions
  // pointerDown: the drain runs inside touchstart/mousedown
  advanceAndDrain: (
    elapsedTime: number,
    options?: { pointerDown?: boolean },
  ) => void;
  // Restarts a settled render loop. Pointer moves and exits use this rather
  // than advanceAndDrain, so they're still advanced on the next frame.
  wake?: () => void;
  summonKeyboard?: () => void;
  // True while the text input proxy holds DOM focus
  isTextProxyFocused?: () => boolean;
}

/**
 * Last known client position of each touch that reached the scene, by
 * identifier.
 */
type TrackedTouches = Map<number, { clientX: number; clientY: number }>;

interface CanvasTouchState {
  touches: TrackedTouches;
  // The finger single-touch mode follows; null when none is down
  primaryTouchId: number | null;
  // Whether the last mouse press was a right press that Rive took
  secondaryPressTaken: boolean;
  // The state machine the canvas's pointer lock was asked for; null when none
  lockOwner: rc.StateMachineInstance | null;
  // Whether the browser has yet to answer that ask
  lockPending: boolean;
  // Whether the ask's promise answers it, so pointerlockerror need not
  lockPromised: boolean;
}

/**
 * Pointer state per canvas. It outlives a single registration, because Rive
 * re-registers the listeners (on play and pause) while a finger can still be
 * down, or between a right press and its context menu event.
 */
const touchStateByCanvas = new WeakMap<
  HTMLCanvasElement | OffscreenCanvas,
  CanvasTouchState
>();

interface ClientCoordinates {
  clientX: number;
  clientY: number;
  identifier: number;
  transformedX?: number | undefined;
  transformedY?: number | undefined;
}

/**
 * Extracts ClientCoordinates from a TouchList, respecting multi-touch vs.
 * single-touch mode. In single-touch mode, only the touch matching
 * primaryTouchId is returned (or the first touch when primaryTouchId is null).
 */
const getTouchCoordinates = (
  changedTouches: TouchList,
  enableMultiTouch: boolean,
  primaryTouchId: number | null,
): ClientCoordinates[] => {
  const coordinates: ClientCoordinates[] = [];
  if (enableMultiTouch) {
    for (let i = 0; i < changedTouches.length; i++) {
      const touch = changedTouches[i];
      coordinates.push({
        clientX: touch.clientX,
        clientY: touch.clientY,
        identifier: touch.identifier,
      });
    }
  } else {
    // In "single-touch mode", only track the primary finger identified at touchstart.
    // Search changedTouches for the touch matching the recorded primary touch identifier, or (on initial touchstart)
    // take the first available touch identifier.
    let primaryTouch: Touch | null =
      primaryTouchId !== null
        ? Array.from(changedTouches).find(
            (t) => t.identifier === primaryTouchId,
          ) ?? null
        : changedTouches[0];
    if (primaryTouch) {
      coordinates.push({
        clientX: primaryTouch.clientX,
        clientY: primaryTouch.clientY,
        identifier: primaryTouch.identifier,
      });
    }
  }
  return coordinates;
};

/** Rive's PointerButton values, which differ from the DOM's MouseEvent.button. */
const RivePointerButton = {
  primary: 0,
  secondary: 1,
  middle: 2,
} as const;

/**
 * The runtime's PointerButton for each DOM MouseEvent.button (left 0,
 * middle 1, right 2), which numbers middle and right the other way round.
 */
const DOM_TO_POINTER_BUTTON = [
  RivePointerButton.primary, // DOM 0: left
  RivePointerButton.middle, // DOM 1: middle
  RivePointerButton.secondary, // DOM 2: right
];

/**
 * The pointer button a press or release is for, as the runtime numbers them.
 * Touch is always primary. Null for buttons a listener can't be bound to, such
 * as back and forward.
 */
const pointerButtonOf = (event: MouseEvent | TouchEvent): number | null =>
  event instanceof MouseEvent
    ? (DOM_TO_POINTER_BUTTON[event.button] ?? null)
    : RivePointerButton.primary;

/**
 * Returns the clientX and clientY properties from touch or mouse events. Also
 * calls preventDefault() on the event if it is a touchstart or touchmove to prevent
 * scrolling the page on mobile devices
 * @param event - Either a TouchEvent or a MouseEvent
 * @param isTouchScrollEnabled - Whether touch scrolling is enabled
 * @param enableMultiTouch - Whether to process multiple simultaneous touches
 * @param primaryTouchId - When working with single touches, only process the touch
 *   with this identifier. Pass null to accept any touch (used during touchstart to
 *   capture the first finger down).
 * @returns - Coordinates of the clientX and clientY properties from the touch/mouse event
 */
const getClientCoordinates = (
  event: MouseEvent | TouchEvent,
  isTouchScrollEnabled: boolean,
  enableMultiTouch: boolean,
  primaryTouchId: number | null,
): ClientCoordinates[] => {
  const touchEvent = event as TouchEvent;
  if (touchEvent.changedTouches?.length) {
    // This flag, if false, prevents touch events on the canvas default behavior
    // which may prevent scrolling if a drag motion on the canvas is performed
    if (!isTouchScrollEnabled && ["touchstart", "touchmove"].includes(event.type)) {
      event.preventDefault();
    }
    return getTouchCoordinates(touchEvent.changedTouches, enableMultiTouch, primaryTouchId);
  }
  return [
    {
      clientX: (event as MouseEvent).clientX,
      clientY: (event as MouseEvent).clientY,
      identifier: 0,
    },
  ];
};

/**
 * Registers mouse move/up/down and wheel callback handlers on the canvas to send meaningful
 * coordinates to the state machine pointer move/up/down/scroll functions based on cursor
 * interaction
 */
export const registerTouchInteractions = ({
  canvas,
  artboard,
  stateMachines = [],
  renderer,
  rive,
  fit,
  alignment,
  isTouchScrollEnabled = false,
  dispatchPointerExit = true,
  enableMultiTouch = false,
  enablePointerLock = true,
  layoutScaleFactor = 1.0,
  advanceAndDrain,
  wake,
  summonKeyboard,
  isTextProxyFocused,
}: TouchInteractionsParams) => {
  if (
    !canvas ||
    !stateMachines.length ||
    !renderer ||
    !rive ||
    !artboard ||
    typeof window === "undefined"
  ) {
    return null;
  }
  // A gesture latched before the previous listeners came down (a pause, say)
  // never reached its idle timeout, and would take the next wheel wherever
  // it lands. These instances are live here; at teardown they may not be.
  for (const stateMachine of stateMachines) {
    stateMachine.cancelScroll();
  }
  /**
   * After a touchend event, some browsers may fire synthetic mouse events
   * (mouseover, mousedown, mousemove, mouseup) if the touch interaction did not cause
   * any default action (such as scrolling).
   *
   * This is done to simulate the behavior of a mouse for applications that do not support
   * touch events.
   *
   * We're keeping track of the previous event to not send the synthetic mouse events if the
   * touch event was a click (touchstart -> touchend).
   *
   * Emulated events only occur when `isTouchScrollEnabled` is true; when false,
   * touchstart is default-prevented, which suppresses them.
   * Emulated mousedown is prevented while the proxy is focused, or it would blur it and
   * drop the keyboard.
   **/
  let _prevEventType: string | null = null;
  let _syntheticEventsActive = false;

  /**
   * primaryTouchId: when enableMultiTouch is false ("single-touch mode"),
   * we track the identifier of the first finger that touched down. All
   * subsequent touch events are filtered to this identifier so that a second
   * finger moving cannot displace the tracked pointer position. Reset to null
   * when the primary finger lifts (or touchcancel is called).
   *
   * touches: a cancel may report no position, or none at all for some
   * touches, so it ends them where they were last seen.
   */
  const _touchState: CanvasTouchState = touchStateByCanvas.get(canvas) ?? {
    touches: new Map(),
    primaryTouchId: null,
    secondaryPressTaken: false,
    lockOwner: null,
    lockPending: false,
    lockPromised: false,
  };
  touchStateByCanvas.set(canvas, _touchState);
  const _activeTouches = _touchState.touches;

  const lockCanvas =
    enablePointerLock && "requestPointerLock" in canvas ? canvas : null;
  // Inside a shadow root the document names the host as the locked element.
  const isPointerLocked = () =>
    lockCanvas !== null &&
    (lockCanvas.getRootNode() as Document | ShadowRoot).pointerLockElement ===
      lockCanvas;
  if (lockCanvas) {
    for (const stateMachine of stateMachines) {
      stateMachine.canLockPointer(true);
    }
  }
  // A lock the browser granted after the last registration let go of it.
  if (isPointerLocked()) {
    document.exitPointerLock();
  }

  // Tells an ask's late answer from the ask that came after it.
  let lockAsks = 0;

  const endPointerLock = () => {
    const owner = _touchState.lockOwner;
    _touchState.lockOwner = null;
    _touchState.lockPending = false;
    owner?.pointerLockChanged(false);
  };

  /**
   * Brings the canvas's pointer lock in line with what the state machines
   * want. Run inside a pointer handler, as the browser grants the lock only
   * to a user gesture, and only a mouse can be locked.
   */
  const syncPointerLock = (fromMouse: boolean) => {
    if (!lockCanvas) {
      return;
    }
    const owner = _touchState.lockOwner;
    if (owner) {
      if (owner.pointerLockWanted() < 0) {
        _touchState.lockOwner = null;
        if (isPointerLocked()) {
          document.exitPointerLock();
        }
      }
      return;
    }
    const wanting = stateMachines.find((sm) => sm.pointerLockWanted() >= 0);
    if (!wanting) {
      return;
    }
    if (!fromMouse) {
      wanting.pointerLockChanged(false);
      return;
    }
    _touchState.lockOwner = wanting;
    _touchState.lockPending = true;
    const ask = ++lockAsks;
    const pending = () => ask === lockAsks && _touchState.lockPending;
    const request = (unadjustedMovement: boolean) => {
      const answer = (
        lockCanvas.requestPointerLock as (options?: {
          unadjustedMovement: boolean;
        }) => Promise<void> | void
      ).call(lockCanvas, unadjustedMovement ? { unadjustedMovement } : undefined);
      // Older browsers return nothing and report a refusal as pointerlockerror.
      _touchState.lockPromised = !!answer;
      return Promise.resolve(answer);
    };
    request(wanting.pointerLockUnadjusted())
      // A browser that cannot give the mouse's own movement still locks.
      .catch((refusal) =>
        pending() && refusal?.name === "NotSupportedError"
          ? request(false)
          : Promise.reject(refusal),
      )
      .catch(() => {
        if (pending()) {
          endPointerLock();
        }
      });
  };

  // Another element's failed ask fires this on the document too.
  const pointerLockErrorCallback = () => {
    if (_touchState.lockPending && !_touchState.lockPromised) {
      endPointerLock();
    }
  };

  const pointerLockChangeCallback = () => {
    if (isPointerLocked()) {
      _touchState.lockPending = false;
      if (_touchState.lockOwner) {
        _touchState.lockOwner.pointerLockChanged(true);
      } else {
        // The ask ended before the browser granted it.
        document.exitPointerLock();
      }
    } else {
      // Escape, a lost focus or the browser took the lock away.
      endPointerLock();
    }
    advanceAndDrain(0);
  };

  /**
   * A locked pointer stays put and reports only how far it went, which goes
   * to the state machine that holds the lock.
   */
  const lockedMoveCallback = (event: MouseEvent) => {
    const owner = _touchState.lockOwner;
    if (!owner) {
      return;
    }
    const boundingRect = lockCanvas!.getBoundingClientRect();
    // Mapping both ends of the move keeps only the scale of the fit.
    const [from, to] = mapToArtboard(boundingRect, [
      { clientX: boundingRect.left, clientY: boundingRect.top },
      {
        clientX: boundingRect.left + event.movementX,
        clientY: boundingRect.top + event.movementY,
      },
    ]);
    owner.pointerMoveRelative(to.x - from.x, to.y - from.y, 0);
    syncPointerLock(true);
    wake?.();
  };

  /**
   * A finger can lift while no listeners are registered (after stop(), say),
   * so its touchend never arrives. A touchstart or touchmove lists every
   * finger still down in `touches`; forget the rest.
   */
  const forgetLiftedTouches = ({ touches, changedTouches }: TouchEvent) => {
    if (!touches) {
      return;
    }
    const down = new Set<number>();
    for (let i = 0; i < touches.length; i++) {
      down.add(touches[i].identifier);
    }
    for (let i = 0; i < (changedTouches?.length ?? 0); i++) {
      down.add(changedTouches[i].identifier);
    }
    _activeTouches.forEach((_, identifier) => {
      if (!down.has(identifier)) {
        _activeTouches.delete(identifier);
      }
    });
    if (
      _touchState.primaryTouchId !== null &&
      !down.has(_touchState.primaryTouchId)
    ) {
      _touchState.primaryTouchId = null;
    }
  };

  /**
   * Tells the state machines how many device pixels an Artboard unit is drawn
   * at, which scripts need to read a pointer's movement on screen.
   */
  let _deviceScaleX = 0;
  let _deviceScaleY = 0;
  const reportDeviceScale = (cssScaleX: number, cssScaleY: number) => {
    const pixelRatio = window.devicePixelRatio || 1;
    const x = cssScaleX * pixelRatio;
    const y = cssScaleY * pixelRatio;
    if (x === _deviceScaleX && y === _deviceScaleY) {
      return;
    }
    _deviceScaleX = x;
    _deviceScaleY = y;
    for (const stateMachine of stateMachines) {
      stateMachine.deviceScale(x, y);
    }
  };

  /**
   * Maps client-space points into Artboard space through the fit and alignment
   * of the canvas.
   */
  const mapToArtboard = (
    boundingRect: DOMRect,
    points: { clientX: number; clientY: number }[],
  ): { x: number; y: number }[] => {
    const forwardMatrix = rive.computeAlignment(
      fit,
      alignment,
      {
        minX: 0,
        minY: 0,
        maxX: boundingRect.width,
        maxY: boundingRect.height,
      },
      artboard.bounds,
      layoutScaleFactor,
    );
    const invertedMatrix = new rive.Mat2D();
    forwardMatrix.invert(invertedMatrix);
    reportDeviceScale(forwardMatrix.xx, forwardMatrix.yy);

    const mapped = points.map(({ clientX, clientY }) => {
      const canvasX = clientX - boundingRect.left;
      const canvasY = clientY - boundingRect.top;
      const canvasCoordinatesVector = new rive.Vec2D(canvasX, canvasY);
      const transformedVector = rive.mapXY(
        invertedMatrix,
        canvasCoordinatesVector,
      );
      const point = { x: transformedVector.x(), y: transformedVector.y() };
      transformedVector.delete();
      canvasCoordinatesVector.delete();
      return point;
    });

    invertedMatrix.delete();
    forwardMatrix.delete();
    return mapped;
  };

  const processEventCallback = (event: MouseEvent | TouchEvent) => {
    if (event.type === "mousemove" && isPointerLocked()) {
      lockedMoveCallback(event as MouseEvent);
      return;
    }
    dispatchPointerEvent(event);
    syncPointerLock(event instanceof MouseEvent);
  };

  const dispatchPointerEvent = (event: MouseEvent | TouchEvent) => {
    // Exit early out of all synthetic mouse events
    // https://stackoverflow.com/questions/9656990/how-to-prevent-simulated-mouse-events-in-mobile-browsers
    // https://stackoverflow.com/questions/25572070/javascript-touchend-versus-click-dilemma
    if (_syntheticEventsActive && event instanceof MouseEvent) {
      if (event.type === "mousedown" && isTextProxyFocused?.()) {
        event.preventDefault();
      }
      // Synthetic event finished
      if (event.type == "mouseup") {
        _syntheticEventsActive = false;
      }

      return;
    }

    // Test if it's a "touch click". This could cause the browser to send
    // synthetic mouse events.
    _syntheticEventsActive =
      isTouchScrollEnabled &&
      event.type === "touchend" &&
      _prevEventType === "touchstart";

    _prevEventType = event.type;

    const boundingRect = (
      event.currentTarget as HTMLCanvasElement
    ).getBoundingClientRect();

    if (event.type === "touchstart" || event.type === "touchmove") {
      forgetLiftedTouches(event as TouchEvent);
    }

    // On touchstart in single-touch mode, record the first new finger as the primary
    // touch if we aren't already tracking one.
    if (!enableMultiTouch && event.type === "touchstart" && _touchState.primaryTouchId === null) {
      const firstTouch = (event as TouchEvent).changedTouches?.[0];
      if (firstTouch) {
        _touchState.primaryTouchId = firstTouch.identifier;
      }
    }

    const coordinateSets = getClientCoordinates(
      event,
      isTouchScrollEnabled,
      enableMultiTouch,
      enableMultiTouch ? null : _touchState.primaryTouchId,
    );
    const positionedSets = coordinateSets.filter(
      (coordinateSet) => coordinateSet.clientX || coordinateSet.clientY,
    );
    mapToArtboard(boundingRect, positionedSets).forEach((point, i) => {
      positionedSets[i].transformedX = point.x;
      positionedSets[i].transformedY = point.y;
    });

    // Only a touchstart the scene saw starts tracking a touch, so a finger
    // that single-touch mode ignored can never be ended by a cancel. Any
    // finger that lifts stops being tracked, whether or not the scene saw it.
    if (event.type === "touchend") {
      const lifted: ArrayLike<Touch> =
        (event as TouchEvent).changedTouches ?? [];
      for (let i = 0; i < lifted.length; i++) {
        _activeTouches.delete(lifted[i].identifier);
      }
    } else if (event.type === "touchstart" || event.type === "touchmove") {
      coordinateSets.forEach(({ clientX, clientY, identifier }) => {
        const tracked = _activeTouches.has(identifier);
        if (event.type === "touchstart" && !tracked) {
          _activeTouches.set(identifier, { clientX, clientY });
        } else if (tracked && (clientX || clientY)) {
          _activeTouches.set(identifier, { clientX, clientY });
        }
      });
    }

    const button = pointerButtonOf(event);
    switch (event.type) {
      /**
       * There's a 2px buffer for a hitRadius when translating the pointer coordinates
       * down to the state machine. In cases where the hitbox is about that much away
       * from the Artboard border, we don't have exact precision on determining pointer
       * exit. We're therefore adding to the translated coordinates on mouseout of a canvas
       * to ensure that we report the mouse has truly exited the hitarea.
       * https://github.com/rive-app/rive-cpp/blob/master/src/animation/state_machine_instance.cpp#L336
       *
       */
      case "mouseout":
        for (const stateMachine of stateMachines) {
          if (dispatchPointerExit) {
            coordinateSets.forEach((coordinateSet) => {
              stateMachine.pointerExit(
                coordinateSet.transformedX,
                coordinateSet.transformedY,
                coordinateSet.identifier,
              );
            });
          } else {
            coordinateSets.forEach((coordinateSet) => {
              stateMachine.pointerMove(
                coordinateSet.transformedX,
                coordinateSet.transformedY,
                coordinateSet.identifier,
              );
            });
          }
        }
        wake?.();
        break;

      // Pointer moving/hovering on the canvas
      case "touchmove":
      case "mouseover":
      case "mousemove": {
        for (const stateMachine of stateMachines) {
          coordinateSets.forEach((coordinateSet) => {
            stateMachine.pointerMove(
              coordinateSet.transformedX,
              coordinateSet.transformedY,
              coordinateSet.identifier,
            );
          });
        }
        wake?.();
        break;
      }
      // Pointer click initiated but not released yet on the canvas
      case "touchstart":
      case "mousedown": {
        if (button === null) {
          break;
        }
        _touchState.secondaryPressTaken = false;
        for (const stateMachine of stateMachines) {
          coordinateSets.forEach(({ transformedX, transformedY, identifier }) => {
            // Another button's press goes only where something listens for
            // it. Elsewhere it belongs to the browser, whose context menu
            // can keep the release, and would hold the pointer down.
            if (
              button !== RivePointerButton.primary &&
              !stateMachine.listensToButtonAt(transformedX, transformedY, button)
            ) {
              return;
            }
            stateMachine.pointerDown(transformedX, transformedY, identifier, button);
            _touchState.secondaryPressTaken ||= button === RivePointerButton.secondary;
          });
        }
        // Advance the state machine immediately so pointer down(s) takes effect synchronously
        advanceAndDrain(0, { pointerDown: true });
        break;
      }
      // Pointer click released on the canvas
      case "touchend": {
        for (const stateMachine of stateMachines) {
          coordinateSets.forEach((coordinateSet) => {
            stateMachine.pointerUp(
              coordinateSet.transformedX,
              coordinateSet.transformedY,
              coordinateSet.identifier,
            );
            stateMachine.pointerExit(
              coordinateSet.transformedX,
              coordinateSet.transformedY,
              coordinateSet.identifier,
            );
          });
        }
        // Advance the state machine immediately so pointer up(s) takes effect synchronously
        advanceAndDrain(0);
        // Still inside the touch gesture — summon the keyboard if the tap focused a
        // text input
        summonKeyboard?.();
        // Release the primary touch lock once that finger lifts so the next
        // touchstart can claim a new primary finger.
        if (
          !enableMultiTouch &&
          coordinateSets.some(
            (c) => c.identifier === _touchState.primaryTouchId,
          )
        ) {
          _touchState.primaryTouchId = null;
        }
        break;
      }
      case "mouseup": {
        if (button === null) {
          break;
        }
        for (const stateMachine of stateMachines) {
          coordinateSets.forEach((coordinateSet) => {
            stateMachine.pointerUp(
              coordinateSet.transformedX,
              coordinateSet.transformedY,
              coordinateSet.identifier,
              button,
            );
          });
        }
        // Advance the state machine immediately so pointer up(s) takes effect synchronously
        advanceAndDrain(0);
        summonKeyboard?.();
        break;
      }
      default:
    }
  };

  /**
   * The browser cancels a touch when the system takes the gesture: a home
   * indicator or edge swipe, an app switch, an alert. Each cancelled touch
   * gets pointerUp then pointerExit, like a lifted finger, so anything
   * waiting for the release doesn't stay pressed. It skips the tap-only side
   * effects (keyboard, emulated mouse events). A page scroll does not cancel
   * the touch in iOS Safari or Android Chrome (it ends with a touchend), so
   * this holds with touch scrolling enabled too.
   */
  const touchCancelCallback = (event: TouchEvent) => {
    const cancelled = new Set<number>();
    const changedTouches: ArrayLike<Touch> = event.changedTouches ?? [];
    for (let i = 0; i < changedTouches.length; i++) {
      const { identifier, clientX, clientY } = changedTouches[i];
      // Touches the scene never saw (a secondary finger in single-touch
      // mode, or one that already ended) are not tracked.
      if (!_activeTouches.has(identifier)) {
        continue;
      }
      cancelled.add(identifier);
      if (clientX || clientY) {
        _activeTouches.set(identifier, { clientX, clientY });
      }
    }
    // A cancel can name only some of the touches, or none. `touches` lists
    // every finger still down, so end any tracked touch missing from it.
    const down = new Set<number>();
    const touches: ArrayLike<Touch> = event.touches ?? [];
    for (let i = 0; i < touches.length; i++) {
      down.add(touches[i].identifier);
    }
    _activeTouches.forEach((_, identifier) => {
      if (!down.has(identifier)) {
        cancelled.add(identifier);
      }
    });
    if (
      _touchState.primaryTouchId === null ||
      cancelled.has(_touchState.primaryTouchId)
    ) {
      _touchState.primaryTouchId = null;
    }
    if (!cancelled.size) {
      return;
    }

    const identifiers = Array.from(cancelled);
    const points = mapToArtboard(
      (event.currentTarget as HTMLCanvasElement).getBoundingClientRect(),
      identifiers.map((identifier) => _activeTouches.get(identifier)!),
    );
    identifiers.forEach((identifier) => _activeTouches.delete(identifier));
    for (const stateMachine of stateMachines) {
      identifiers.forEach((identifier, i) => {
        const { x, y } = points[i];
        stateMachine.pointerUp(x, y, identifier);
        stateMachine.pointerExit(x, y, identifier);
      });
    }
    // Advance immediately so the release takes effect synchronously
    advanceAndDrain(0);
  };

  /**
   * Keeps the browser's context menu from opening where the content listens
   * to the secondary button, so a right click there goes to Rive alone.
   * Elsewhere the menu opens as usual.
   */
  const contextMenuCallback = (event: MouseEvent) => {
    // The press may have moved or hidden its listener before this event, so
    // a right press Rive took keeps the menu closed even with nothing there now.
    if (_touchState.secondaryPressTaken) {
      _touchState.secondaryPressTaken = false;
      event.preventDefault();
      return;
    }
    const [point] = mapToArtboard(
      (event.currentTarget as HTMLCanvasElement).getBoundingClientRect(),
      [event],
    );
    if (
      stateMachines.some((stateMachine) =>
        stateMachine.listensToButtonAt(point.x, point.y, RivePointerButton.secondary),
      )
    ) {
      event.preventDefault();
    }
  };

  /**
   * Forwards wheel and trackpad scrolling to the state machines. The page keeps
   * the wheel unless a scroll view actually moves, so it still scrolls when
   * Rive has nothing to scroll or a view sits at its edge.
   */
  const wheelMomentum = new WheelMomentumDetector();
  const wheelCallback = (event: WheelEvent) => {
    // Pinch zoom arrives as a ctrl+wheel and belongs to the page. A wheel that
    // can't be cancelled is part of a sequence the page is already scrolling;
    // taking it too would move both.
    if (event.ctrlKey || !event.cancelable) {
      wheelMomentum.reset();
      return;
    }
    // Read before the deltas: Firefox reports pixels once a delta has been
    // read first.
    const deltaMode = event.deltaMode;
    let deltaX = event.deltaX;
    let deltaY = event.deltaY;
    // Shift+wheel scrolls sideways. Most browsers already report it on the x
    // axis; a vertical-only view would decline it on y.
    if (event.shiftKey && !deltaX) {
      deltaX = deltaY;
      deltaY = 0;
    }

    const boundingRect = (
      event.currentTarget as HTMLCanvasElement
    ).getBoundingClientRect();
    // A page is the canvas's visible size, the nearest the host can get to the
    // scroll view's own.
    const toPixelsX =
      deltaMode === WheelEvent.DOM_DELTA_LINE
        ? PIXELS_PER_LINE
        : deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? boundingRect.width
          : 1;
    const toPixelsY =
      deltaMode === WheelEvent.DOM_DELTA_LINE
        ? PIXELS_PER_LINE
        : deltaMode === WheelEvent.DOM_DELTA_PAGE
          ? boundingRect.height
          : 1;
    // The DOM reports how far to scroll; the runtime wants how far content
    // travels.
    const scrollX = -deltaX * toPixelsX;
    const scrollY = -deltaY * toPixelsY;
    if (!scrollX && !scrollY) {
      return;
    }

    // Mapping both ends of the delta keeps only the scale of the fit.
    const [position, moved] = mapToArtboard(boundingRect, [
      { clientX: event.clientX, clientY: event.clientY },
      { clientX: event.clientX + scrollX, clientY: event.clientY + scrollY },
    ]);
    // The DOM never says whether a pixel delta came from a trackpad, so it
    // counts as precise either way, as it does in the browser's own scrolling.
    const precise = deltaMode === WheelEvent.DOM_DELTA_PIXEL;
    const timeStamp = event.timeStamp / 1000;
    // Momentum bounces at the end of a scroll view; the fingers stretch it.
    let phase = SCROLL_PHASE_UPDATE;
    if (!precise) {
      wheelMomentum.reset();
    } else if (wheelMomentum.isMomentum(event, deltaX, deltaY)) {
      phase = SCROLL_PHASE_MOMENTUM;
    }

    // A latched state machine owns the rest of its gesture, even past its edge.
    const latched = stateMachines.filter((sm) => sm.hasScrollLatch());
    const ordered = latched.concat(
      stateMachines.filter((sm) => latched.indexOf(sm) === -1),
    );
    const consumed = ordered.some(
      (stateMachine) =>
        stateMachine.pointerScroll(
          position.x,
          position.y,
          moved.x - position.x,
          moved.y - position.y,
          phase,
          precise,
          timeStamp,
          0,
        ) !== 0,
    );
    if (!consumed) {
      return;
    }
    event.preventDefault();
    // Advance now so the scroll lands on the next frame drawn.
    advanceAndDrain(0);
  };

  const callback = processEventCallback.bind(this);
  canvas.addEventListener("mouseover", callback);
  canvas.addEventListener("mouseout", callback);
  canvas.addEventListener("mousemove", callback);
  canvas.addEventListener("mousedown", callback);
  canvas.addEventListener("mouseup", callback);
  canvas.addEventListener("touchmove", callback, {
    passive: isTouchScrollEnabled,
  });
  canvas.addEventListener("touchstart", callback, {
    passive: isTouchScrollEnabled,
  });
  canvas.addEventListener("touchend", callback);
  canvas.addEventListener("touchcancel", touchCancelCallback);
  canvas.addEventListener("contextmenu", contextMenuCallback);
  // Not passive, or preventDefault could not keep the page from scrolling.
  canvas.addEventListener("wheel", wheelCallback, { passive: false });
  if (lockCanvas) {
    document.addEventListener("pointerlockchange", pointerLockChangeCallback);
    document.addEventListener("pointerlockerror", pointerLockErrorCallback);
  }
  return () => {
    canvas.removeEventListener("mouseover", callback);
    canvas.removeEventListener("mouseout", callback);
    canvas.removeEventListener("mousemove", callback);
    canvas.removeEventListener("mousedown", callback);
    canvas.removeEventListener("mouseup", callback);
    canvas.removeEventListener("touchmove", callback);
    canvas.removeEventListener("touchstart", callback);
    canvas.removeEventListener("touchend", callback);
    canvas.removeEventListener("touchcancel", touchCancelCallback);
    canvas.removeEventListener("contextmenu", contextMenuCallback);
    canvas.removeEventListener("wheel", wheelCallback);
    if (lockCanvas) {
      document.removeEventListener(
        "pointerlockchange",
        pointerLockChangeCallback,
      );
      document.removeEventListener(
        "pointerlockerror",
        pointerLockErrorCallback,
      );
      // Nothing is left to hear the lock end, so it ends here.
      if (isPointerLocked()) {
        document.exitPointerLock();
      } else if (_touchState.lockPending) {
        // The browser has yet to answer the ask this teardown gives up on.
        const answered = () => {
          document.removeEventListener("pointerlockchange", answered);
          document.removeEventListener("pointerlockerror", answered);
          if (isPointerLocked()) {
            document.exitPointerLock();
          }
        };
        document.addEventListener("pointerlockchange", answered);
        document.addEventListener("pointerlockerror", answered);
      }
      // Last, so an owner that is already deleted can't keep the cursor.
      endPointerLock();
    }
  };
};
