import type { GameSummary } from "@/lib/games/types";

export const STATUSES = {
  backlog: { label: "Backlog", hint: "Games you want to play" },
  playing: { label: "Currently Playing", hint: "Games you are playing now" },
  completed: { label: "Completed", hint: "Games you have finished" },
  dropped: { label: "Dropped", hint: "Games you stopped playing" },
} as const;
export type LibraryStatus = keyof typeof STATUSES;
export const STATUS_IDS = Object.keys(STATUSES) as LibraryStatus[];

export interface LibraryEntry {
  game: GameSummary;
  status: LibraryStatus;
  /** Personal 1-10 score, editable once completed */
  rating: number | null;
  addedAt: string;
  updatedAt: string;
}

export type Library = Record<string, LibraryEntry>;
