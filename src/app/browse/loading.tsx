export default function Loading() {
  return (
    <div className="container-page pt-10" role="status" aria-label="Loading games">
      <div className="skeleton mb-6 h-12 w-72" />
      <div className="skeleton mb-8 h-28" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {Array.from({ length: 12 }, (_, i) => <div key={i} className="skeleton aspect-[3/4]" />)}
      </div>
    </div>
  );
}
