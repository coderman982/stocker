export default function BrowseLoading() {
  return (
    <div className="space-y-6">
      <section className="card space-y-3 p-6">
        <div className="h-3 w-24 animate-pulse rounded bg-white/[0.06]" />
        <div className="h-9 w-72 max-w-full animate-pulse rounded bg-white/[0.08]" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-white/[0.04]" />
      </section>

      <section className="card p-5">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 11 }).map((_, index) => (
            <div
              key={index}
              className="h-7 w-24 animate-pulse rounded-full bg-white/[0.05]"
            />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="card space-y-4 p-5">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-white/[0.06]" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-white/[0.08]" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-white/[0.04]" />
          </div>
        ))}
      </section>
    </div>
  );
}
