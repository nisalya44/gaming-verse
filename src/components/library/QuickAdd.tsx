"use client";

import Link from "next/link";
import type { GameSummary } from "@/lib/games/types";
import { libraryActions, useLibrary } from "@/lib/library/store";
import { STATUSES } from "@/lib/library/types";

/** One-press "add to backlog"; becomes a link to the library once added. */
export function QuickAdd({ game }: { game: GameSummary }) {
  const library = useLibrary();
  const entry = library?.[game.slug];
  if (entry) {
    return (
      <Link href="/library" className="btn btn-ghost">
        <span aria-hidden="true" className="text-teal">✓</span> In {STATUSES[entry.status].label}
      </Link>
    );
  }
  return (
    <button type="button" className="btn btn-ghost" disabled={!library} onClick={() => libraryActions.setStatus(game, "backlog")}>
      <span aria-hidden="true">+</span> Add to Backlog
    </button>
  );
}
