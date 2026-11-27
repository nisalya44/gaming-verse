import type { GameSummary } from "./types";

/** Strips a game down to what client components need, keeping payloads small. */
export function toSummary(g: GameSummary): GameSummary {
  const { slug, title, releaseDate, genres, platforms, rating, coverUrl, backdropUrl } = g;
  return { slug, title, releaseDate, genres, platforms, rating, coverUrl, backdropUrl };
}
