import Image from "next/image";
import Link from "next/link";
import { formatRating } from "@/lib/format";
import type { GameSummary } from "@/lib/games/types";

export function TopRated({ games }: { games: GameSummary[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {games.map((game, i) => (
        <li key={game.slug}>
          <Link href={`/games/${game.slug}`} className="group flex items-center gap-4 py-3 transition-colors hover:bg-soft/5">
            <span className="display w-8 text-center text-2xl text-muted group-hover:text-pink">{i + 1}</span>
            <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
              <Image src={game.backdropUrl} alt="" fill sizes="112px" className="object-cover transition duration-500 group-hover:scale-105" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">{game.title}</span>
              <span className="block truncate text-sm text-muted">{game.genres.join(", ")}</span>
            </span>
            <span className="heading pr-2 text-xl tabular-nums text-orange">
              <span className="sr-only">Rated </span>{formatRating(game.rating)}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
