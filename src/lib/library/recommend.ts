import type { Genre, GameSummary } from "@/lib/games/types";
import type { Library, LibraryStatus } from "./types";

const WEIGHT: Record<LibraryStatus, number> = { playing: 3, completed: 2, backlog: 1, dropped: -2 };

export interface Recommendation {
  game: GameSummary;
  /** The genre that contributed most to this pick */
  because: Genre;
}

/** Ranks games outside the library by how well their genres match it. */
export function recommend(library: Library, candidates: readonly GameSummary[], limit: number): Recommendation[] {
  const taste = new Map<Genre, number>();
  for (const { game, status, rating } of Object.values(library)) {
    // A personal score above 5 raises the weight, below 5 lowers it.
    const weight = WEIGHT[status] + (status === "completed" && rating ? (rating - 5) / 2 : 0);
    for (const genre of game.genres) taste.set(genre, (taste.get(genre) ?? 0) + weight);
  }
  return candidates
    .filter((game) => !library[game.slug])
    .map((game) => {
      const scored = game.genres.map((genre) => [genre, taste.get(genre) ?? 0] as const);
      const score = scored.reduce((sum, [, value]) => sum + value, 0) / Math.sqrt(game.genres.length);
      const because = [...scored].sort((a, b) => b[1] - a[1])[0]?.[0];
      return { game, because, score };
    })
    .filter((r): r is Recommendation & { score: number } => r.score > 0 && r.because !== undefined)
    .sort((a, b) => b.score - a.score || (b.game.rating ?? 0) - (a.game.rating ?? 0))
    .slice(0, limit)
    .map(({ game, because }) => ({ game, because }));
}
