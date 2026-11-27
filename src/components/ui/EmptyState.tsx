import { Palm } from "./Palm";

export function EmptyState({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/60 px-6 py-10 sm:px-10">
      <Palm className="pointer-events-none absolute -bottom-6 right-2 h-44 text-pink/15" />
      <div className="relative max-w-md">
        <h3 className="heading text-xl">{title}</h3>
        <p className="mt-2 text-muted">{children}</p>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
