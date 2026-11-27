import type { Metadata } from "next";
import Link from "next/link";
import { FilterForm } from "@/components/browse/FilterForm";
import { GameCard } from "@/components/game/GameCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { todayISO } from "@/lib/format";
import { games } from "@/lib/games";
import { isReleased, parseSearchQuery } from "@/lib/games/query";
import { toSummary } from "@/lib/games/summary";

export const metadata: Metadata = { title: "Browse games" };

export default async function BrowsePage({ searchParams }: PageProps<"/browse">) {
  const query = parseSearchQuery(await searchParams);
  const [results, facets] = await Promise.all([games.search(query), games.facets()]);
  const today = todayISO();

  return (
    <div className="container-page pt-10">
      <h1 className="display mb-6 text-4xl sm:text-5xl">Browse games</h1>
      {/* The key resets the fields when the URL changes from elsewhere. */}
      <FilterForm key={JSON.stringify(query)} query={query} facets={facets} />
      <p className="my-6 text-sm text-muted" role="status">
        {results.length} {results.length === 1 ? "game" : "games"}
        {query.q && ` matching “${query.q}”`}
      </p>
      {results.length === 0 ? (
        <EmptyState title="No games match" action={<Link href="/browse" className="btn btn-primary">Clear all filters</Link>}>
          Try a shorter search or remove a filter.
        </EmptyState>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {results.map((game, i) => (
            <GameCard key={game.slug} game={toSummary(game)} eager={i < 6} upcoming={!isReleased(game.releaseDate, today)} />
          ))}
        </div>
      )}
    </div>
  );
}
