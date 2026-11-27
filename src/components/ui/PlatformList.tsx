import { PLATFORMS, type PlatformId } from "@/lib/games/types";

export function PlatformList({ platforms, max = 8 }: { platforms: PlatformId[]; max?: number }) {
  const hidden = platforms.length - max;
  return (
    <ul className="flex flex-wrap gap-1" aria-label="Platforms">
      {platforms.slice(0, max).map((id) => (
        <li key={id} className="rounded border border-line px-1.5 py-0.5 text-[0.6875rem] font-semibold text-muted">
          <abbr title={PLATFORMS[id].name} className="no-underline">{PLATFORMS[id].short}</abbr>
        </li>
      ))}
      {hidden > 0 && <li className="px-1 py-0.5 text-[0.6875rem] font-semibold text-muted">+{hidden}</li>}
    </ul>
  );
}
