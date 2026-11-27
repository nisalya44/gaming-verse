import { todayISO } from "@/lib/format";
import type { GameProvider, ShelfKind } from "../provider";
import { isReleased, searchGames } from "../query";
import { toSummary } from "../summary";
import { GENRES, PLATFORM_IDS, type Game } from "../types";
import { FEATURED_SLUGS, SAMPLE_GAMES } from "./catalog";

const RECENT_DAYS = 100;

function daysBefore(iso: string, days: number) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().slice(0, 10);
}

export function selectShelf(games: readonly Game[], kind: ShelfKind, today: string): Game[] {
  const released = games.filter((g) => isReleased(g.releaseDate, today));
  const upcoming = games.filter((g) => !isReleased(g.releaseDate, today));
  switch (kind) {
    case "trending":
      return [...games].sort((a, b) => b.trending - a.trending);
    case "popular":
      return released.sort((a, b) => b.popularity - a.popularity);
    case "topRated":
      return released.filter((g) => g.rating !== null).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case "anticipated":
      return upcoming.sort((a, b) => b.anticipation - a.anticipation);
    case "upcoming":
      return upcoming.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
    case "recent":
      return released
        .filter((g) => g.releaseDate >= daysBefore(today, RECENT_DAYS))
        .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  }
}

const find = (slug: string) => SAMPLE_GAMES.find((g) => g.slug === slug) ?? null;

export const sampleProvider: GameProvider = {
  isSample: true,
  async featured() {
    return FEATURED_SLUGS.map(find).filter((g): g is Game => g !== null);
  },
  async shelf(kind, limit) {
    return selectShelf(SAMPLE_GAMES, kind, todayISO()).slice(0, limit);
  },
  async bySlug(slug) {
    return find(slug);
  },
  async similar(slug, limit) {
    const game = find(slug);
    if (!game) return [];
    const overlap = (other: Game) => other.genres.filter((g) => game.genres.includes(g)).length;
    return SAMPLE_GAMES.filter((g) => g.slug !== slug && overlap(g) > 0)
      .sort((a, b) => overlap(b) - overlap(a) || b.popularity - a.popularity)
      .slice(0, limit);
  },
  async search(query) {
    return searchGames(SAMPLE_GAMES, query, todayISO());
  },
  async candidates() {
    return SAMPLE_GAMES.map(toSummary);
  },
  async facets() {
    const years = [...new Set(SAMPLE_GAMES.map((g) => Number(g.releaseDate.slice(0, 4))))];
    const genres = GENRES.map((genre) => {
      const matches = SAMPLE_GAMES.filter((g) => g.genres.includes(genre));
      const best = [...matches].sort((a, b) => b.popularity - a.popularity)[0];
      return { genre, count: matches.length, artUrl: best?.backdropUrl ?? "" };
    }).filter((entry) => entry.count > 0);
    const platforms = PLATFORM_IDS.map((id) => ({
      id,
      count: SAMPLE_GAMES.filter((g) => g.platforms.includes(id)).length,
    })).filter((entry) => entry.count > 0);
    return { years: years.sort((a, b) => b - a), genres, platforms };
  },
};
