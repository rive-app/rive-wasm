/** Where the wearer points on the flat panel, 0 to 1 from its top left. */
export interface XRPanelPointer {
  x: number;
  y: number;
  pressed: boolean;
}

/** Why `enterXR` could not start a session. `cause` is the browser's own error, if any. */
export class XRUnavailableError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = "XRUnavailableError";
    // An es5 build loses the subclass, which instanceof needs.
    Object.setPrototypeOf(this, XRUnavailableError.prototype);
  }
}

/** What a session shows around the file: nothing, or the real room. */
export type XRMode = "vr" | "room";
