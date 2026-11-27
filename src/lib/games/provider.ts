import type { SearchQuery } from "./query";
import type { Game, Genre, GameSummary, PlatformId } from "./types";

export type ShelfKind = "trending" | "popular" | "topRated" | "anticipated" | "upcoming" | "recent";

export interface Facets {
  years: number[];
  genres: { genre: Genre; count: number; artUrl: string }[];
  platforms: { id: PlatformId; count: number }[];
}

/**
 * Everything the UI knows about game data. Pages depend on this interface only,
 * so a live source can replace the sample one without touching components.
 */
export interface GameProvider {
  /** True while the data is invented placeholder content. */
  readonly isSample: boolean;
  featured(): Promise<Game[]>;
  shelf(kind: ShelfKind, limit: number): Promise<Game[]>;
  bySlug(slug: string): Promise<Game | null>;
  similar(slug: string, limit: number): Promise<Game[]>;
  search(query: SearchQuery): Promise<Game[]>;
  /** Pool that library-based recommendations are picked from. */
  candidates(): Promise<GameSummary[]>;
  facets(): Promise<Facets>;
}
