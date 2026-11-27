import { describe, expect, it } from "vitest";
import { SAMPLE_GAMES } from "@/lib/games/sample/catalog";
import { toSummary } from "@/lib/games/summary";
import { parseLibrary, removeGame, setRating, setStatus } from "@/lib/library/reducer";
import { recommend } from "@/lib/library/recommend";
import { entriesToImport, entryFromRow, entryToRow } from "@/lib/library/rows";

const game = toSummary(SAMPLE_GAMES.find((g) => g.slug === "hollow-meridian")!);
const t1 = "2026-11-01T00:00:00Z";
const t2 = "2026-11-02T00:00:00Z";

describe("library", () => {
  it("adds, moves and removes a game while keeping the added date", () => {
    const added = setStatus({}, game, "backlog", t1);
    const moved = setStatus(added, game, "playing", t2);
    expect(moved[game.slug]).toMatchObject({ status: "playing", addedAt: t1, updatedAt: t2 });
    expect(removeGame(moved, game.slug)).toEqual({});
  });

  it("only scores completed games with whole numbers from 1 to 10", () => {
    const playing = setStatus({}, game, "playing", t1);
    expect(setRating(playing, game.slug, 8, t2)).toBe(playing);
    const done = setStatus(playing, game, "completed", t2);
    expect(setRating(done, game.slug, 8, t2)[game.slug]?.rating).toBe(8);
    expect(setRating(done, game.slug, 11, t2)).toBe(done);
  });

  it("survives damaged storage", () => {
    expect(parseLibrary("not json")).toEqual({});
    expect(parseLibrary('{"x":{"status":"playing"}}')).toEqual({});
    const good = setStatus({}, game, "backlog", t1);
    expect(parseLibrary(JSON.stringify(good))).toEqual(good);
  });

  it("recommends by genre, never repeating library games", () => {
    const candidates = SAMPLE_GAMES.map(toSummary);
    expect(recommend({}, candidates, 5)).toEqual([]);
    const picks = recommend(setStatus({}, game, "playing", t1), candidates, 5);
    expect(picks.length).toBeGreaterThan(0);
    expect(picks.every((p) => p.game.slug !== game.slug && p.game.genres.some((g) => game.genres.includes(g)))).toBe(true);
    expect(recommend(setStatus({}, game, "dropped", t1), candidates, 5)).toEqual([]);
  });
});

describe("account sync", () => {
  const entry = setStatus({}, game, "backlog", t2)[game.slug]!;

  it("imports only browser entries the account lacks or has older copies of", () => {
    const older = { ...entry, updatedAt: t1 };
    expect(entriesToImport({ [game.slug]: entry }, {})).toEqual([entry]);
    expect(entriesToImport({ [game.slug]: entry }, { [game.slug]: older })).toEqual([entry]);
    expect(entriesToImport({ [game.slug]: older }, { [game.slug]: entry })).toEqual([]);
  });

  it("round-trips database rows and rejects unusable ones", () => {
    const row = entryToRow("user-1", entry);
    expect(entryFromRow({ ...row, updated_at: "2026-11-02T05:30:00+05:30" })).toMatchObject({ updatedAt: "2026-11-02T00:00:00.000Z" });
    expect(entryFromRow({ ...row, game: {} as never })).toBeNull();
    expect(entryFromRow({ ...row, game_slug: "other" })).toBeNull();
  });
});
