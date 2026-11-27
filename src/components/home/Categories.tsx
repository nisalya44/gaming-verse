import Image from "next/image";
import Link from "next/link";
import type { Facets } from "@/lib/games/provider";
import { PLATFORMS } from "@/lib/games/types";

const count = (n: number) => `${n} ${n === 1 ? "game" : "games"}`;

export function GenreTiles({ genres }: { genres: Facets["genres"] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {genres.map(({ genre, count: n, artUrl }, i) => (
        <li key={genre} className={i < 2 ? "md:col-span-2" : ""}>
          <Link href={`/browse?genre=${encodeURIComponent(genre)}`} className="group relative flex h-28 items-end overflow-hidden rounded-xl p-4 ring-1 ring-line hover:ring-teal">
            <Image src={artUrl} alt="" fill sizes="(min-width: 768px) 40rem, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-tr from-midnight via-midnight/55 to-pink/10" />
            <span className="relative">
              <span className="heading block text-lg">{genre}</span>
              <span className="text-xs text-soft/75">{count(n)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PlatformTiles({ platforms }: { platforms: Facets["platforms"] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
      {platforms.map(({ id, count: n }) => (
        <li key={id} className="bg-midnight last:max-sm:col-span-2 last:sm:max-lg:col-span-2">
          <Link href={`/browse?platform=${id}`} className="group block h-full p-4 transition-colors hover:bg-surface">
            <span className="display block text-2xl group-hover:text-teal">{PLATFORMS[id].short}</span>
            <span className="mt-2 block text-xs text-muted">{PLATFORMS[id].name}</span>
            <span className="block text-xs font-semibold">{count(n)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
