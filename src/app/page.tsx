import { GameShelf } from "@/components/game/GameShelf";
import { Anticipated } from "@/components/home/Anticipated";
import { GenreTiles, PlatformTiles } from "@/components/home/Categories";
import { ForYou } from "@/components/home/ForYou";
import { Hero } from "@/components/home/Hero";
import { ReleaseTimeline } from "@/components/home/ReleaseTimeline";
import { TopRated } from "@/components/home/TopRated";
import { Section } from "@/components/ui/Section";
import { games } from "@/lib/games";
import { toSummary } from "@/lib/games/summary";

// Countdowns and "recently released" depend on today's date.
export const revalidate = 3600;

export default async function HomePage() {
  const [featured, trending, popular, topRated, anticipated, upcoming, recent, facets, candidates] =
    await Promise.all([
      games.featured(),
      games.shelf("trending", 12),
      games.shelf("popular", 12),
      games.shelf("topRated", 5),
      games.shelf("anticipated", 3),
      games.shelf("upcoming", 6),
      games.shelf("recent", 12),
      games.facets(),
      games.candidates(),
    ]);

  return (
    <>
      <Hero games={featured.map((g) => ({ ...toSummary(g), tagline: g.tagline, description: g.description }))} />
      <div className="container-page mt-12 space-y-20">
        <Section title="Trending games">
          <GameShelf label="Trending games" games={trending.map(toSummary)} />
        </Section>
        <Section title="Popular games" href="/browse?sort=popular&status=released">
          <GameShelf label="Popular games" games={popular.map(toSummary)} />
        </Section>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-10">
          <Section title="Top rated" href="/browse?sort=rating">
            <TopRated games={topRated.map(toSummary)} />
          </Section>
          <Section title="Most anticipated" href="/browse?status=upcoming">
            <Anticipated games={anticipated.map(toSummary)} />
          </Section>
        </div>
        {upcoming.length > 0 && (
          <Section title="Upcoming releases" href="/browse?status=upcoming">
            <ReleaseTimeline games={upcoming.map(toSummary)} />
          </Section>
        )}
        {recent.length > 0 && (
          <Section title="Recently released" href="/browse?sort=newest&status=released">
            <GameShelf label="Recently released" games={recent.map(toSummary)} />
          </Section>
        )}
        <Section title="Popular genres">
          <GenreTiles genres={facets.genres.slice().sort((a, b) => b.count - a.count).slice(0, 10)} />
        </Section>
        <Section title="Browse by platform">
          <PlatformTiles platforms={facets.platforms} />
        </Section>
        <Section title="Picked for you">
          <ForYou candidates={candidates} />
        </Section>
      </div>
    </>
  );
}
