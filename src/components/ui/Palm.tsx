const FRONDS = [-175, -142, -105, -68, -32, 2];

/** Decorative palm silhouette drawn from simple geometry. Inherits text colour. */
export function Palm({ className }: { className?: string }) {
  const top = { x: 118, y: 74 };
  const round = (n: number) => Math.round(n * 10) / 10;
  return (
    <svg viewBox="0 0 220 300" className={className} aria-hidden="true" fill="currentColor" stroke="currentColor">
      <path d="M88 300C96 220 100 140 115 74l7 1c-9 70-11 150-9 225z" stroke="none" />
      {FRONDS.map((deg) => {
        const a = (deg * Math.PI) / 180;
        const point = (t: number) => ({
          x: top.x + Math.cos(a) * 92 * t,
          y: top.y + Math.sin(a) * 92 * t + 58 * t * t,
        });
        const leaves = Array.from({ length: 22 }, (_, i) => {
          const t = (i + 1) / 24;
          const p = point(t);
          const q = point(t + 0.1);
          const len = 22 * Math.sin(Math.PI * t) ** 0.6;
          return `M${round(p.x)} ${round(p.y)}L${round(q.x)} ${round(q.y + len)}M${round(p.x)} ${round(p.y)}L${round(q.x)} ${round(q.y - len * 0.35)}`;
        }).join("");
        const mid = point(0.5);
        const end = point(1);
        return (
          <g key={deg}>
            <path d={`M${top.x} ${top.y}Q${round(mid.x)} ${round(mid.y - 14)} ${round(end.x)} ${round(end.y)}`} fill="none" strokeWidth="2.4" />
            <path d={leaves} fill="none" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
}
