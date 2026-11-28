export default function StockDetailsLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-4 w-32 animate-pulse rounded bg-white/[0.05]" />
        <div className="h-6 w-24 animate-pulse rounded-full bg-white/[0.05]" />
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-col gap-6 p-5 md:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 animate-pulse rounded-2xl bg-white/[0.06]" />
            <div className="space-y-3">
              <div className="h-7 w-56 animate-pulse rounded bg-white/[0.08]" />
              <div className="h-4 w-72 max-w-full animate-pulse rounded bg-white/[0.04]" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-10 w-40 animate-pulse rounded bg-white/[0.08]" />
            <div className="h-4 w-28 animate-pulse rounded bg-white/[0.04]" />
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-white/[0.05] sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="space-y-2 border-r border-white/[0.05] px-4 py-3">
              <div className="h-2.5 w-16 animate-pulse rounded bg-white/[0.05]" />
              <div className="h-4 w-20 animate-pulse rounded bg-white/[0.08]" />
            </div>
          ))}
        </div>
      </section>

      <section className="card space-y-4 p-6">
        <div className="h-5 w-48 animate-pulse rounded bg-white/[0.08]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-2.5 w-20 animate-pulse rounded bg-white/[0.05]" />
              <div className="h-4 w-32 animate-pulse rounded bg-white/[0.08]" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="card h-[560px] animate-pulse bg-white/[0.02] xl:col-span-8" />
        <div className="card h-[420px] animate-pulse bg-white/[0.02] xl:col-span-4" />
      </section>
    </div>
  );
}
