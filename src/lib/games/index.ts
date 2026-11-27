import "server-only";
import type { GameProvider } from "./provider";
import { sampleProvider } from "./sample/provider";

/** The one place that chooses the data source. A live IGDB provider plugs in here. */
export const games: GameProvider = sampleProvider;
