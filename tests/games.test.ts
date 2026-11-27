import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseSearchQuery, searchGames } from "@/lib/games/query";
import { SAMPLE_GAMES, FEATURED_SLUGS } from "@/lib/games/sample/catalog";
import { selectShelf } from "@/lib/games/sample/provider";

const TODAY = "2026-11-27";
const search = (params: Record<string, string>) =>
  searchGames(SAMPLE_GAMES, parseSearchQuery(params), TODAY);

describe("search", () => {
  it("matches title, genre, developer, publisher and platform", () => {
    expect(search({ q: "neon tide" })[0]?.slug).toBe("neon-tide");
    expect(search({ q: "racing" }).length).toBeGreaterThan(0);
    expect(search({ q: "lanternfish" }).every((g) => g.developer === "Lanternfish Works")).toBe(true);
    expect(search({ q: "boardwalk digital" }).length).toBeGreaterThan(0);
    expect(search({ q: "nintendo switch 2" }).every((g) => g.platforms.includes("switch2"))).toBe(true);
  });

  it("combines filters", () => {
    const result = search({ status: "upcoming", platform: "ps5", year: "2027" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((g) => g.releaseDate > TODAY && g.releaseDate.startsWith("2027") && g.platforms.includes("ps5"))).toBe(true);
    expect(search({ rating: "9" }).every((g) => (g.rating ?? 0) >= 9)).toBe(true);
  });

  it("ignores invalid URL parameters", () => {
    expect(parseSearchQuery({ genre: "nope", platform: "x", year: "abc", rating: "99", status: "?", sort: "toString" }))
      .toEqual({ sort: "popular" });
  });
});

describe("shelves", () => {
  it("separates released from upcoming", () => {
    expect(selectShelf(SAMPLE_GAMES, "upcoming", TODAY).every((g) => g.releaseDate > TODAY && g.rating === null)).toBe(true);
    expect(selectShelf(SAMPLE_GAMES, "topRated", TODAY).every((g) => g.releaseDate <= TODAY)).toBe(true);
    expect(selectShelf(SAMPLE_GAMES, "recent", TODAY).map((g) => g.slug)).toContain("neon-tide");
  });
});

describe("sample catalogue", () => {
  it("has unique slugs, valid featured entries and every image on disk", () => {
    const slugs = SAMPLE_GAMES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of FEATURED_SLUGS) expect(slugs).toContain(slug);
    for (const g of SAMPLE_GAMES) {
      for (const url of [g.coverUrl, g.backdropUrl, ...g.screenshots]) expect(existsSync(`public${url}`), url).toBe(true);
    }
  });
});
