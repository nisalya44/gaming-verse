import { SITE } from "@/lib/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <defs>
          <linearGradient id="vp-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff4fa3" />
            <stop offset="1" stopColor="#ff9955" />
          </linearGradient>
          <mask id="vp-cuts">
            <rect width="32" height="32" fill="#fff" />
            <path d="M0 18h32v1.6H0zM0 23h32v2H0z" fill="#000" />
          </mask>
        </defs>
        <path d="M6 4.5c0-2 2.2-3.2 3.9-2.2l19 11.5c1.6 1 1.6 3.4 0 4.4l-19 11.5C8.2 30.7 6 29.5 6 27.5z" fill="url(#vp-sun)" mask="url(#vp-cuts)" />
      </svg>
      <span className="display text-xl">{SITE.name}</span>
    </span>
  );
}
