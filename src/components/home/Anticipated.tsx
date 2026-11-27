import Image from "next/image";
import Link from "next/link";
import { daysUntil, formatDate, todayISO } from "@/lib/format";
import type { GameSummary } from "@/lib/games/types";

export function Anticipated({ games }: { games: GameSummary[] }) {
  const today = todayISO();
  return (
    <ul className="grid gap-4">
      {games.map((game) => {
        const days = daysUntil(game.releaseDate, today);
        return (
          <li key={game.slug}>
            <Link href={`/games/${game.slug}`} className="group relative flex h-36 items-end justify-between gap-4 overflow-hidden rounded-2xl p-4 ring-1 ring-line hover:ring-pink/70">
              <Image src={game.backdropUrl} alt="" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
              <span className="relative min-w-0">
                <span className="heading block truncate text-xl">{game.title}</span>
                <span className="text-sm text-soft/80">{formatDate(game.releaseDate)}</span>
              </span>
              <span className="relative shrink-0 text-right leading-none">
                <span className="display block text-3xl tabular-nums">{days}</span>
                <span className="text-xs font-semibold text-soft/80">{days === 1 ? "day to go" : "days to go"}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
