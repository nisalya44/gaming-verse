import { Logo } from "@/components/ui/Logo";
import { Palm } from "@/components/ui/Palm";
import { games } from "@/lib/games";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      <div className="relative h-40" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink/10 to-orange/30" />
        <Palm className="absolute -bottom-3 left-[3%] h-40 text-midnight" />
        <Palm className="absolute -bottom-6 left-[11%] h-28 text-midnight" />
        <Palm className="absolute -bottom-3 right-[5%] h-36 -scale-x-100 text-midnight" />
      </div>
      <div className="bg-midnight py-10">
        <div className="container-page flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <Logo />
          <div className="max-w-xl text-sm text-muted">
            <p>{SITE.name} is an independent project. It is not affiliated with Rockstar Games or any other game publisher.</p>
            {games.isSample && <p className="mt-2">This is a preview build. Every game, studio, score and image shown is an invented sample.</p>}
          </div>
        </div>
      </div>
    </footer>
  );
}
