import { todayISO } from "@/lib/format";
import { isReleased } from "@/lib/games/query";
import type { GameSummary } from "@/lib/games/types";
import { GameCard } from "./GameCard";
import { Shelf } from "./Shelf";

export function GameShelf({ label, games }: { label: string; games: GameSummary[] }) {
  const today = todayISO();
  return (
    <Shelf label={label}>
      {games.map((game) => (
        <GameCard key={game.slug} game={game} upcoming={!isReleased(game.releaseDate, today)} />
      ))}
    </Shelf>
  );
}
