import Image from "next/image";
import Link from "next/link";
import { PlatformList } from "@/components/ui/PlatformList";
import { formatDayMonth, formatMonthYear } from "@/lib/format";
import type { GameSummary } from "@/lib/games/types";

/** Expects games already sorted by release date. */
export function ReleaseTimeline({ games }: { games: GameSummary[] }) {
  const months = new Map<string, GameSummary[]>();
  for (const game of games) {
    const month = formatMonthYear(game.releaseDate);
    months.set(month, [...(months.get(month) ?? []), game]);
  }
  return (
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
      {[...months].map(([month, list]) => (
        <div key={month}>
          <h3 className="heading mb-3 text-orange">{month}</h3>
          <ul className="space-y-4 border-l border-line pl-4">
            {list.map((game) => (
              <li key={game.slug} className="relative">
                <span className="absolute -left-[1.3rem] top-8 size-2 rounded-full bg-pink" aria-hidden="true" />
                <Link href={`/games/${game.slug}`} className="group flex gap-3">
                  <span className="relative h-18 w-13.5 shrink-0 overflow-hidden rounded-md">
                    <Image src={game.coverUrl} alt="" fill sizes="54px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-teal">{formatDayMonth(game.releaseDate)}</span>
                    <span className="block truncate font-bold group-hover:text-pink">{game.title}</span>
                    <PlatformList platforms={game.platforms} max={4} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
