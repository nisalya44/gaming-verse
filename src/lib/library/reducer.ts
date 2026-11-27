import type { GameSummary } from "@/lib/games/types";
import { STATUS_IDS, type Library, type LibraryEntry, type LibraryStatus } from "./types";

export function setStatus(library: Library, game: GameSummary, status: LibraryStatus, now: string): Library {
  const existing = library[game.slug];
  return {
    ...library,
    [game.slug]: {
      game,
      status,
      rating: existing?.rating ?? null,
      addedAt: existing?.addedAt ?? now,
      updatedAt: now,
    },
  };
}

export function setRating(library: Library, slug: string, rating: number | null, now: string): Library {
  const entry = library[slug];
  if (!entry || entry.status !== "completed") return library;
  if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 10)) return library;
  return { ...library, [slug]: { ...entry, rating, updatedAt: now } };
}

export function removeGame(library: Library, slug: string): Library {
  const next = { ...library };
  delete next[slug];
  return next;
}

export function isEntry(value: unknown): value is LibraryEntry {
  const e = value as Partial<LibraryEntry> | null;
  return (
    !!e &&
    typeof e.game?.slug === "string" &&
    typeof e.game.title === "string" &&
    Array.isArray(e.game.genres) &&
    Array.isArray(e.game.platforms) &&
    typeof e.updatedAt === "string" &&
    STATUS_IDS.includes(e.status as LibraryStatus)
  );
}

/** Reads stored text defensively: bad or outdated entries are dropped, never thrown. */
export function parseLibrary(raw: string | null): Library {
  if (!raw) return {};
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return {};
    return Object.fromEntries(Object.entries(data).filter(([, value]) => isEntry(value))) as Library;
  } catch {
    return {};
  }
}
