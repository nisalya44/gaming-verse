"use client";

import Image from "next/image";
import Link from "next/link";
import { formatDate, todayISO } from "@/lib/format";
import { isReleased } from "@/lib/games/query";
import { allowedStatuses } from "@/lib/library/rules";
import { libraryActions } from "@/lib/library/store";
import { STATUSES, type LibraryEntry, type LibraryStatus } from "@/lib/library/types";
import { RatingPicker } from "./RatingPicker";

export function LibraryRow({ entry, onRemoved }: { entry: LibraryEntry; onRemoved: (entry: LibraryEntry) => void }) {
  const { game, status, rating } = entry;
  const options = allowedStatuses(isReleased(game.releaseDate, todayISO()));

  return (
    <li className="flex gap-4 rounded-2xl border border-line bg-surface/70 p-3">
      <Link href={`/games/${game.slug}`} tabIndex={-1} aria-hidden="true" className="relative aspect-[3/4] w-24 shrink-0 self-start overflow-hidden rounded-lg">
        <Image src={game.coverUrl} alt="" fill sizes="96px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1 space-y-2">
        <div>
          <h2 className="truncate font-bold"><Link href={`/games/${game.slug}`} className="hover:text-pink">{game.title}</Link></h2>
          <p className="text-xs text-muted">Updated {formatDate(entry.updatedAt.slice(0, 10))}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="field max-w-48"
            aria-label={`Status of ${game.title}`}
            value={status}
            onChange={(event) => libraryActions.setStatus(game, event.target.value as LibraryStatus)}
          >
            {options.map((id) => <option key={id} value={id}>{STATUSES[id].label}</option>)}
          </select>
          <button
            type="button"
            className="btn text-coral hover:underline"
            onClick={() => {
              libraryActions.remove(game.slug);
              onRemoved(entry);
            }}
          >
            Remove<span className="sr-only"> {game.title}</span>
          </button>
        </div>
        {status === "completed" && (
          <RatingPicker title={game.title} value={rating} onChange={(next) => libraryActions.setRating(game.slug, next)} />
        )}
      </div>
    </li>
  );
}
