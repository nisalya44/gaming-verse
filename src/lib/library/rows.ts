import type { GameSummary } from "@/lib/games/types";
import { isEntry } from "./reducer";
import type { Library, LibraryEntry, LibraryStatus } from "./types";

export interface LibraryRow {
  game_slug: string;
  status: LibraryStatus;
  rating: number | null;
  game: GameSummary;
  added_at: string;
  updated_at: string;
}

const iso = (value: string) => new Date(value).toISOString();

/** Returns null for rows whose stored game details are unusable. */
export function entryFromRow(row: LibraryRow): LibraryEntry | null {
  const entry = {
    game: row.game,
    status: row.status,
    rating: row.rating,
    addedAt: iso(row.added_at),
    updatedAt: iso(row.updated_at),
  };
  return isEntry(entry) && entry.game.slug === row.game_slug ? entry : null;
}

export function entryToRow(userId: string, entry: LibraryEntry) {
  return {
    user_id: userId,
    game_slug: entry.game.slug,
    status: entry.status,
    rating: entry.rating,
    game: entry.game,
    added_at: entry.addedAt,
    updated_at: entry.updatedAt,
  };
}

/** Browser entries to copy into an account: those it lacks, or has an older copy of. */
export function entriesToImport(local: Library, remote: Library): LibraryEntry[] {
  return Object.values(local).filter((entry) => {
    const stored = remote[entry.game.slug];
    return !stored || Date.parse(entry.updatedAt) > Date.parse(stored.updatedAt);
  });
}
