"use client";

import Link from "next/link";
import type { GameSummary } from "@/lib/games/types";
import { allowedStatuses } from "@/lib/library/rules";
import { libraryActions, useLibraryState } from "@/lib/library/store";
import { STATUSES } from "@/lib/library/types";
import { LibraryLoadError, SaveStatus } from "@/components/library/LibraryStatus";
import { RatingPicker } from "@/components/library/RatingPicker";

export function LibraryControl({ game, released }: { game: GameSummary; released: boolean }) {
  const { library, loadFailed } = useLibraryState();
  const entry = library?.[game.slug];

  if (loadFailed && !library) return <LibraryLoadError />;
  if (!library) return <div className="skeleton h-36" aria-label="Loading your library" />;

  return (
    <section aria-labelledby="library-heading" className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="library-heading" className="heading text-lg">
          {entry ? "In your library" : "Add to your library"}
        </h2>
        <Link href="/library" className="text-sm font-semibold text-teal hover:underline">Open library</Link>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Library status">
        {allowedStatuses(released).map((status) => (
          <button
            key={status}
            type="button"
            className="btn btn-ghost"
            aria-pressed={entry?.status === status}
            onClick={() => libraryActions.setStatus(game, status)}
          >
            {STATUSES[status].label}
          </button>
        ))}
        {entry && (
          <button type="button" className="btn text-coral hover:underline" onClick={() => libraryActions.remove(game.slug)}>
            Remove
          </button>
        )}
      </div>

      {!released && <p className="mt-3 text-sm text-muted">Other statuses open up once the game is released.</p>}
      {entry?.status === "completed" && (
        <div className="mt-4">
          <RatingPicker
            title={game.title}
            value={entry.rating}
            onChange={(rating) => libraryActions.setRating(game.slug, rating)}
          />
        </div>
      )}
      <div className="mt-3"><SaveStatus /></div>
    </section>
  );
}
