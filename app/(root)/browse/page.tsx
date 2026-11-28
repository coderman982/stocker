import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe2, SearchX } from "lucide-react";
import SearchCommand from "@/components/SearchCommand";
import WatchlistButton from "@/components/WatchlistButton";
import { getStocksByCountry } from "@/lib/actions/finnhub.actions";
import {
  COUNTRY_STOCK_GROUPS,
  POPULAR_STOCK_SUGGESTIONS,
} from "@/lib/constants";
import { cn, formatCompactNumber } from "@/lib/utils";

export const metadata = {
  title: "Browse by country",
  description: "Discover stocks from markets around the world.",
};

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const { country } = await searchParams;

  const countries: CountryBrowseOption[] = COUNTRY_STOCK_GROUPS.map(
    ({ code, label, symbols }) => ({
      code,
      label,
      symbolCount: symbols.length,
    })
  );

  const requested = country?.trim().toUpperCase() ?? "";
  const selectedGroup =
    COUNTRY_STOCK_GROUPS.find((group) => group.code === requested) ??
    COUNTRY_STOCK_GROUPS[0];
  const selectedCountry: CountryBrowseOption = {
    code: selectedGroup.code,
    label: selectedGroup.label,
    symbolCount: selectedGroup.symbols.length,
  };

  return (
    <div className="space-y-6">
      <section className="animate-fade-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-2">Global markets</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Browse stocks by country
          </h1>
          <p className="hero-subtitle">
            Explore companies from major markets around the world. Pick a
            country to see its most popular stocks.
          </p>
        </div>

        <SearchCommand
          renderAs="button"
          label="Search stocks"
          initialStocks={POPULAR_STOCK_SUGGESTIONS}
        />
      </section>

      <section className="animate-fade-up-delay-1 card p-4 md:p-5">
        <div className="flex flex-wrap gap-2">
          {countries.map((option) => (
            <Link
              key={option.code}
              href={`/browse?country=${option.code}`}
              className={cn(
                "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                selectedCountry.code === option.code
                  ? "border-yellow-500/40 bg-yellow-500/10 text-yellow-400"
                  : "border-white/[0.07] bg-white/[0.02] text-gray-400 hover:border-white/[0.14] hover:text-white"
              )}
            >
              {option.label}
              <span className="ml-1.5 text-[10px] text-gray-600">
                {option.symbolCount}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Suspense
        fallback={
          <BrowseResultsSkeleton
            label={`${selectedCountry.label} stocks`}
            count={selectedCountry.symbolCount}
          />
        }
      >
        <BrowseResults country={country} />
      </Suspense>
    </div>
  );
}

async function BrowseResults({ country }: { country?: string }) {
  const data = await getStocksByCountry(country);

  return (
    <section className="animate-fade-up-delay-1">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            {data.selectedCountry.label} stocks
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Company profiles refresh every 15 minutes
          </p>
        </div>
        <span className="stat-chip">
          {data.stocks.length} {data.stocks.length === 1 ? "stock" : "stocks"}
        </span>
      </div>

      {data.stocks.length === 0 ? (
        <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
          <SearchX className="mb-4 h-7 w-7 text-gray-600" />
          <h3 className="empty-title">No stocks to show</h3>
          <p className="empty-description">
            Try another country or search for a specific company.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.stocks.map((stock) => (
            <article
              key={stock.symbol}
              className="card p-5 transition-colors hover:border-white/[0.14]"
            >
              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`/stocks/${encodeURIComponent(stock.symbol)}`}
                  className="group flex min-w-0 items-center gap-3"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-[11px] font-bold text-yellow-500">
                    {stock.symbol.slice(0, 2)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-gray-100 transition-colors group-hover:text-white">
                      {stock.name}
                    </span>
                    <span className="block truncate text-xs text-gray-500">
                      {stock.symbol}
                      {stock.exchange ? ` · ${stock.exchange}` : ""}
                    </span>
                  </span>
                </Link>

                <WatchlistButton
                  symbol={stock.symbol}
                  company={stock.name}
                  isInWatchlist={stock.isInWatchlist}
                  type="icon"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.05] pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                  <Globe2 className="h-3.5 w-3.5" />
                  {stock.countryName}
                </span>
                <span className="truncate text-xs text-gray-400">
                  {stock.marketCap
                    ? `$${formatCompactNumber(stock.marketCap)}`
                    : stock.industry || stock.exchange || "View details"}
                </span>
              </div>

              <Link
                href={`/stocks/${encodeURIComponent(stock.symbol)}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-yellow-500 transition-colors hover:text-yellow-400"
              >
                View stock
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function BrowseResultsSkeleton({
  label,
  count,
}: {
  label: string;
  count: number;
}) {
  return (
    <section className="animate-fade-up-delay-1">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            {label}
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Loading latest company profiles...
          </p>
        </div>
        <span className="stat-chip">{count} stocks</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="card space-y-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-white/[0.06]" />
                <div className="space-y-2">
                  <div className="h-4 w-32 animate-pulse rounded bg-white/[0.08]" />
                  <div className="h-3 w-20 animate-pulse rounded bg-white/[0.04]" />
                </div>
              </div>
              <div className="h-8 w-8 animate-pulse rounded-lg bg-white/[0.04]" />
            </div>
            <div className="h-3 w-24 animate-pulse rounded bg-white/[0.04]" />
          </div>
        ))}
      </div>
    </section>
  );
}
