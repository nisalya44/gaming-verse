import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GameFacts } from "@/components/game/GameFacts";
import { GameShelf } from "@/components/game/GameShelf";
import { LibraryControl } from "@/components/game/LibraryControl";
import { ScreenshotGallery } from "@/components/game/ScreenshotGallery";
import { Trailers } from "@/components/game/Trailers";
import { PlatformList } from "@/components/ui/PlatformList";
import { Score } from "@/components/ui/Score";
import { Section } from "@/components/ui/Section";
import { daysUntil, formatDate, todayISO, yearOf } from "@/lib/format";
import { games } from "@/lib/games";
import { isReleased } from "@/lib/games/query";
import { toSummary } from "@/lib/games/summary";

export async function generateMetadata({ params }: PageProps<"/games/[slug]">): Promise<Metadata> {
  const game = await games.bySlug((await params).slug);
  return game ? { title: game.title, description: game.tagline } : { title: "Game not found" };
}

export default async function GamePage({ params }: PageProps<"/games/[slug]">) {
  const { slug } = await params;
  const game = await games.bySlug(slug);
  if (!game) notFound();
  const similar = await games.similar(slug, 8);
  const today = todayISO();
  const released = isReleased(game.releaseDate, today);
  const days = daysUntil(game.releaseDate, today);

  return (
    <article>
      <div className="relative h-72 sm:h-[26rem] lg:h-[32rem]">
        <Image src={game.backdropUrl} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />
      </div>

      <div className="container-page relative -mt-24 sm:-mt-40">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:gap-8">
          <div className="relative aspect-[3/4] w-36 shrink-0 overflow-hidden rounded-2xl shadow-2xl shadow-midnight ring-1 ring-soft/20 sm:w-56">
            <Image src={game.coverUrl} alt={`${game.title} cover`} fill sizes="224px" loading="eager" className="object-cover" />
          </div>
          <div className="min-w-0 pb-1">
            <h1 className="display text-[clamp(2.25rem,6vw,4.5rem)]">{game.title}</h1>
            <p className="mt-2 text-lg font-semibold text-orange">{game.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
              <Score value={game.rating} />
              <span>
                {released
                  ? yearOf(game.releaseDate)
                  : `Releases ${formatDate(game.releaseDate)}, ${days} ${days === 1 ? "day" : "days"} to go`}
              </span>
              <span className="text-muted">{game.genres.join(", ")}</span>
              <PlatformList platforms={game.platforms} />
            </div>
          </div>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <div className="min-w-0 space-y-12">
            <LibraryControl game={toSummary(game)} released={released} />
            <Section title="About">
              <p className="max-w-[68ch] text-lg leading-relaxed text-soft/90">{game.description}</p>
            </Section>
            <Section title="Screenshots" description={games.isSample ? "Sample artwork standing in for screenshots" : undefined}>
              <ScreenshotGallery images={game.screenshots} title={game.title} />
            </Section>
            <Section title="Trailers">
              <Trailers trailers={game.trailers} />
            </Section>
          </div>
          <GameFacts game={game} />
        </div>

        {similar.length > 0 && (
          <Section title="More like this" className="mt-16">
            <GameShelf label="More like this" games={similar.map(toSummary)} />
          </Section>
        )}
      </div>
    </article>
  );
}
