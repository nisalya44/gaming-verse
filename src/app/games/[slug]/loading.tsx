export default function Loading() {
  return (
    <div role="status" aria-label="Loading game">
      <div className="skeleton h-72 !rounded-none sm:h-[26rem] lg:h-[32rem]" />
      <div className="container-page mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-4">
          <div className="skeleton h-12 w-2/3" />
          <div className="skeleton h-36" />
          <div className="skeleton h-64" />
        </div>
        <div className="skeleton h-96" />
      </div>
    </div>
  );
}
