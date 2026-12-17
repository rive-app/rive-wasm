import { XRUnavailableError } from "./xr";

// Stands in for xr_driver.ts in the packages that cannot show a headset.
export const xrModeFor = async (): Promise<null> => null;

export class XRDriver {
  constructor() {
    throw new XRUnavailableError("Rive: this package cannot show a headset.");
  }
}
