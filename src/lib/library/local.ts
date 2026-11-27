import { parseLibrary } from "./reducer";
import type { Library } from "./types";

export const STORAGE_KEY = "viceplay.library.v1";

export function readLocal(): Library {
  try {
    return parseLibrary(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return {};
  }
}

/** Returns false when the browser refuses to save. */
export function writeLocal(library: Library): boolean {
  try {
    if (Object.keys(library).length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
    return true;
  } catch {
    return false;
  }
}
