import { formatRating } from "@/lib/format";

export function Score({ value, className = "" }: { value: number | null; className?: string }) {
  if (value === null) return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded-md bg-midnight/85 px-2 py-1 text-sm font-bold tabular-nums ${className}`}>
      <svg viewBox="0 0 20 20" className="size-3.5 fill-orange" aria-hidden="true">
        <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.500 7.700l5.9-.8z" />
      </svg>
      <span className="sr-only">Rated </span>
      {formatRating(value)}
    </span>
  );
}
