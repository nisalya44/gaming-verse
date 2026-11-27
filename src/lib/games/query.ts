import { GENRES, PLATFORMS, PLATFORM_IDS, type Game, type Genre, type PlatformId } from "./types";

export const SORTS = {
  popular: "Most popular",
  rating: "Highest rated",
  newest: "Newest first",
  title: "Title A to Z",
} as const;
export type SortKey = keyof typeof SORTS;
export type ReleaseStatus = "released" | "upcoming";

export interface SearchQuery {
  q?: string;
  genre?: Genre;
  platform?: PlatformId;
  year?: number;
  minRating?: number;
  status?: ReleaseStatus;
  sort: SortKey;
}

type RawParams = Record<string, string | string[] | undefined>;

/** Turns untrusted URL parameters into a valid query. Unknown values are ignored. */
export function parseSearchQuery(params: RawParams): SearchQuery {
  const get = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
  };
  const genre = get("genre");
  const platform = get("platform");
  const status = get("status");
  const sort = get("sort");
  const year = Number(get("year"));
  const minRating = Number(get("rating"));
  return {
    q: get("q")?.slice(0, 80),
    genre: GENRES.find((g) => g === genre),
    platform: PLATFORM_IDS.find((p) => p === platform),
    year: Number.isInteger(year) && year > 1970 ? year : undefined,
    minRating: minRating > 0 && minRating <= 10 ? minRating : undefined,
    status: status === "released" || status === "upcoming" ? status : undefined,
    sort: sort && Object.hasOwn(SORTS, sort) ? (sort as SortKey) : "popular",
  };
}

export const isReleased = (releaseDate: string, today: string) => releaseDate <= today;

const normalise = (text: string) =>
  text.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function matchesText(game: Game, q: string) {
  const haystack = normalise(
    [
      game.title,
      game.developer,
      game.publisher,
      ...game.genres,
      ...game.platforms.flatMap((p) => [PLATFORMS[p].name, PLATFORMS[p].short]),
    ].join(" "),
  );
  return normalise(q).split(/\s+/).every((word) => haystack.includes(word));
}

export function searchGames(games: readonly Game[], query: SearchQuery, today: string): Game[] {
  const { q, genre, platform, year, minRating, status, sort } = query;
  const result = games.filter(
    (g) =>
      (!q || matchesText(g, q)) &&
      (!genre || g.genres.includes(genre)) &&
      (!platform || g.platforms.includes(platform)) &&
      (!year || g.releaseDate.startsWith(`${year}-`)) &&
      (!minRating || (g.rating ?? 0) >= minRating) &&
      (!status || isReleased(g.releaseDate, today) === (status === "released")),
  );
  const order: Record<SortKey, (a: Game, b: Game) => number> = {
    popular: (a, b) => b.popularity - a.popularity,
    rating: (a, b) => (b.rating ?? -1) - (a.rating ?? -1),
    newest: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
    title: (a, b) => a.title.localeCompare(b.title),
  };
  return result.sort(order[sort]);
}
