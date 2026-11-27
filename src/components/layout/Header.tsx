import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { games } from "@/lib/games";
import { SITE } from "@/lib/site";
import { DesktopNav } from "./DesktopNav";
import { HeaderSearch } from "./HeaderSearch";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-midnight/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-4 lg:gap-8">
        <Link href="/" aria-label={`${SITE.name} home`}><Logo /></Link>
        <DesktopNav />
        <div className="ml-auto flex items-center gap-3">
          {games.isSample && (
            <span className="rounded-full border border-teal/50 px-2.5 py-1 text-xs font-semibold text-teal" title="All games shown are invented placeholders">
              Sample data
            </span>
          )}
          <HeaderSearch />
        </div>
      </div>
    </header>
  );
}
