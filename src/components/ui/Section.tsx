import Link from "next/link";

interface Props {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ title, description, href, linkLabel = "See all", children, className = "" }: Props) {
  const id = `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={id} className={`min-w-0 ${className}`}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <div className="horizon mb-3" aria-hidden="true" />
          <h2 id={id} className="heading text-2xl sm:text-3xl">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted">{description}</p>}
        </div>
        {href && (
          <Link href={href} className="shrink-0 py-2 text-sm font-semibold text-teal underline-offset-4 hover:underline">
            {linkLabel}<span className="sr-only">: {title}</span>
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
