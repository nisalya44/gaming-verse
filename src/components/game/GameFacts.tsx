import Link from "next/link";
import { formatDate, formatRating } from "@/lib/format";
import { PLATFORMS, type Game } from "@/lib/games/types";

const search = (value: string) => `/browse?q=${encodeURIComponent(value)}`;
const linkClass = "text-teal underline-offset-4 hover:underline";

export function GameFacts({ game }: { game: Game }) {
  const rows: [string, React.ReactNode][] = [
    ["Release date", formatDate(game.releaseDate)],
    ["Developer", <Link key="d" href={search(game.developer)} className={linkClass}>{game.developer}</Link>],
    ["Publisher", <Link key="p" href={search(game.publisher)} className={linkClass}>{game.publisher}</Link>],
    ["Genres", game.genres.map((g, i) => (
      <span key={g}>{i > 0 && ", "}<Link href={`/browse?genre=${g}`} className={linkClass}>{g}</Link></span>
    ))],
    ["Platforms", game.platforms.map((p) => PLATFORMS[p].name).join(", ")],
    ["Game modes", game.modes.join(", ")],
    ["Age guidance", game.ageGuidance],
  ];
  if (game.playtimeHours) rows.push(["Typical playtime", `About ${game.playtimeHours} hours`]);

  return (
    <aside aria-label="Game details" className="space-y-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-center">
        <div className="bg-surface p-4">
          <p className="display text-3xl text-orange">{game.rating === null ? "–" : formatRating(game.rating)}</p>
          <p className="mt-1 text-xs text-muted">{game.rating === null ? "No game rating yet" : "Game rating"}</p>
        </div>
        <div className="bg-surface p-4">
          <p className="display text-3xl text-teal">{game.userRating === null ? "–" : formatRating(game.userRating)}</p>
          <p className="mt-1 text-xs text-muted">
            {game.userRating === null ? "No player ratings yet" : `${game.userRatingCount.toLocaleString("en-GB")} player ratings`}
          </p>
        </div>
      </div>
      <dl className="divide-y divide-line text-sm">
        {rows.map(([term, value]) => (
          <div key={term} className="grid grid-cols-[8rem_1fr] gap-3 py-3">
            <dt className="text-muted">{term}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
