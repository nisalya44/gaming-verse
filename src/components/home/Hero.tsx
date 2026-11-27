"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuickAdd } from "@/components/library/QuickAdd";
import { PlatformList } from "@/components/ui/PlatformList";
import { Score } from "@/components/ui/Score";
import { yearOf } from "@/lib/format";
import type { GameSummary } from "@/lib/games/types";

export type HeroGame = GameSummary & { tagline: string; description: string };

export function Hero({ games }: { games: HeroGame[] }) {
  const [index, setIndex] = useState(0);
  const game = games[index] ?? games[0];
  if (!game) return null;

  return (
    <section aria-label="Featured games" className="relative isolate flex min-h-[38rem] flex-col justify-end overflow-hidden lg:min-h-[min(46rem,88vh)]">
      {games.map((item, i) => (
        <Image
          key={item.slug}
          src={item.backdropUrl}
          alt=""
          fill
          sizes="100vw"
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "auto"}
          className={`-z-20 object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight/85 via-midnight/25 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/45 to-transparent lg:via-midnight/10" />

      <div className="container-page grid gap-8 pb-8 pt-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="max-w-2xl" aria-live="polite">
          <h1 className="display text-[clamp(2.75rem,8vw,6rem)]">{game.title}</h1>
          <p className="mt-3 text-lg font-semibold text-orange sm:text-xl">{game.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <Score value={game.rating} />
            <span>{yearOf(game.releaseDate)}</span>
            <span className="text-soft/90">{game.genres.join(", ")}</span>
            <PlatformList platforms={game.platforms} />
          </div>
          <p className="mt-4 line-clamp-3 max-w-xl text-soft/85">{game.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/games/${game.slug}`} className="btn btn-primary">View game</Link>
            <QuickAdd game={game} />
          </div>
        </div>

        <ul className="flex gap-3 overflow-x-auto p-1 lg:justify-end">
          {games.map((item, i) => (
            <li key={item.slug} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className="group relative block h-16 w-28 cursor-pointer overflow-hidden rounded-lg ring-1 ring-line transition aria-pressed:ring-2 aria-pressed:ring-pink sm:h-20 sm:w-32"
              >
                <Image src={item.backdropUrl} alt="" fill sizes="128px" loading="eager" className="object-cover opacity-60 transition group-hover:opacity-100 group-aria-pressed:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-midnight to-transparent px-2 pb-1 pt-4 text-left text-xs font-bold">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
