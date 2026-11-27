import Image from "next/image";
import Link from "next/link";
import { PlatformList } from "@/components/ui/PlatformList";
import { Score } from "@/components/ui/Score";
import { formatDate, yearOf } from "@/lib/format";
import type { GameSummary } from "@/lib/games/types";

interface Props {
  game: GameSummary;
  /** Replaces the year and genre line, e.g. a release date or a reason */
  note?: string;
  upcoming?: boolean;
  /** Set for cards visible without scrolling */
  eager?: boolean;
}

export function GameCard({ game, note, upcoming, eager }: Props) {
  return (
    <article className="group relative min-w-0">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface ring-1 ring-line transition duration-300 group-hover:-translate-y-1 group-hover:ring-pink/70 group-focus-within:ring-pink">
        <Image
          src={game.coverUrl}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 640px) 220px, 45vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pink/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <Score value={game.rating} className="absolute right-2 top-2" />
      </div>
      <h3 className="mt-3 truncate font-bold">
        {/* The stretched link makes the whole card clickable with one tab stop. */}
        <Link href={`/games/${game.slug}`} className="after:absolute after:inset-0">{game.title}</Link>
      </h3>
      <p className="mb-2 flex gap-3 truncate text-sm text-muted">
        {note ?? (
          <>
            <span className="text-soft">{upcoming ? formatDate(game.releaseDate) : yearOf(game.releaseDate)}</span>
            <span className="truncate">{game.genres[0]}</span>
          </>
        )}
      </p>
      <PlatformList platforms={game.platforms} max={3} />
    </article>
  );
}
