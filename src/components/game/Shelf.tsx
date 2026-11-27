"use client";

import { useRef } from "react";

/** A horizontally scrolling row with previous and next buttons on larger screens. */
export function Shelf({ label, children }: { label: string; children: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const scroll = (direction: 1 | -1) =>
    row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <div className="group/shelf relative">
      <div ref={row} className="shelf" role="group" aria-label={label}>{children}</div>
      {([-1, 1] as const).map((direction) => (
        <button
          key={direction}
          type="button"
          onClick={() => scroll(direction)}
          aria-label={`${direction === 1 ? "Next" : "Previous"} in ${label}`}
          className={`btn btn-ghost absolute top-[32%] hidden size-11 !px-0 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/shelf:opacity-100 sm:inline-flex ${direction === 1 ? "-right-3" : "-left-3"}`}
        >
          <svg viewBox="0 0 24 24" className={`size-5 ${direction === 1 ? "" : "rotate-180"}`} aria-hidden="true">
            <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
      ))}
    </div>
  );
}
