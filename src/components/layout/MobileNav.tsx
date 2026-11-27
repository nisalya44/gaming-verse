"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, NAV_ITEMS } from "./nav-items";

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-midnight/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <ul className="grid auto-cols-fr grid-flow-col">
        {NAV_ITEMS.map(({ href, label, icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive(pathname, href) ? "page" : undefined}
              className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-muted aria-[current=page]:text-pink"
            >
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d={icon} /></svg>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
