"use client";

import Link from "next/link";
import { useMemo } from "react";
import { GameCard } from "@/components/game/GameCard";
import { Shelf } from "@/components/game/Shelf";
import { EmptyState } from "@/components/ui/EmptyState";
import type { GameSummary } from "@/lib/games/types";
import { recommend } from "@/lib/library/recommend";
import { useLibraryState } from "@/lib/library/store";
import { LibraryLoadError } from "@/components/library/LibraryStatus";

export function ForYou({ candidates }: { candidates: GameSummary[] }) {
  const { library, loadFailed } = useLibraryState();
  const picks = useMemo(() => (library ? recommend(library, candidates, 10) : []), [library, candidates]);

  if (loadFailed && !library) return <LibraryLoadError />;
  if (!library) return <div className="skeleton h-72" aria-label="Loading recommendations" />;
  if (picks.length === 0) {
    return (
      <EmptyState title="No picks yet" action={<Link href="/browse" className="btn btn-primary">Browse games</Link>}>
        Add a few games you enjoy to your library. Picks are based on the genres you play and how you score them.
      </EmptyState>
    );
  }
  return (
    <Shelf label="Picked for you">
      {picks.map(({ game, because }) => (
        <GameCard key={game.slug} game={game} note={`Because you like ${because}`} />
      ))}
    </Shelf>
  );
}
