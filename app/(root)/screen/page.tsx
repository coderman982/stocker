import Link from "next/link";
import { ArrowRight, Filter, Info, SlidersHorizontal } from "lucide-react";
import SignalBadge from "@/components/analysis/SignalBadge";
import {
  filterScreenerRows,
  getScreenerUniverse,
  type ScreenerFilters,
} from "@/lib/screener";
import {
  cn,
  formatCompactNumber,
  formatPercent,
  formatPrice,
} from "@/lib/utils";

export const metadata = {
  title: "Stock Screener",
  description: "Filter stocks by valuation, dividend, size and buy/sell signals.",
};

const selectClass =
  "h-9 w-full rounded-lg border border-white/[0.08] bg-gray-900/60 px-3 text-sm text-gray-200 outline-none transition-colors focus:border-yellow-500/50";
const labelClass =
  "text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600";

function readParam(
  value: string | string[] | undefined
): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function ScreenerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters: ScreenerFilters = {
    query: readParam(params.query),
    industry: readParam(params.industry),
    marketCap: readParam(params.marketCap),
    maxPe: readParam(params.maxPe),
    minDividend: readParam(params.minDividend),
    signal: readParam(params.signal),
    sort: readParam(params.sort) || "score",
  };

  const universe = await getScreenerUniverse();
  const industries = Array.from(
    new Set(
      universe
        .map((row) => row.industry)
        .filter((industry): industry is string => Boolean(industry))
    )
  ).sort();
  const rows = filterScreenerRows(universe, filters);

  return (
    <div className="space-y-6">
      <section className="animate-fade-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-2">Research</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Stock screener
          </h1>
          <p className="hero-subtitle">
            Filter a curated universe by valuation, income, size and generated
            buy/sell signals.
          </p>
        </div>
        <span className="stat-chip">
          {universe.length} stocks screened · refreshed every 5 minutes
        </span>
      </section>

      <section className="animate-fade-up-delay-1 card p-5 md:p-6">
        <div className="mb-5 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-yellow-500" />
          <h2 className="font-display text-base font-semibold text-gray-100">
            Filters
          </h2>
        </div>

        <form method="get" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1.5">
            <span className={labelClass}>Search</span>
            <input
              name="query"
              defaultValue={filters.query}
              placeholder="Symbol or company"
              className={selectClass}
            />
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Industry</span>
            <select
              name="industry"
              defaultValue={filters.industry}
              className={selectClass}
            >
              <option value="">All industries</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Market cap</span>
            <select
              name="marketCap"
              defaultValue={filters.marketCap}
              className={selectClass}
            >
              <option value="">Any size</option>
              <option value="mid">Over $1B</option>
              <option value="large">Over $10B</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Max P/E</span>
            <select name="maxPe" defaultValue={filters.maxPe} className={selectClass}>
              <option value="">Any P/E</option>
              <option value="15">Below 15</option>
              <option value="30">Below 30</option>
              <option value="50">Below 50</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Min dividend yield</span>
            <select
              name="minDividend"
              defaultValue={filters.minDividend}
              className={selectClass}
            >
              <option value="">Any yield</option>
              <option value="1">Over 1%</option>
              <option value="2">Over 2%</option>
              <option value="4">Over 4%</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Signal</span>
            <select name="signal" defaultValue={filters.signal} className={selectClass}>
              <option value="">All signals</option>
              <option value="buy">Buy / Strong Buy</option>
              <option value="hold">Hold</option>
              <option value="sell">Sell / Strong Sell</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className={labelClass}>Sort by</span>
            <select name="sort" defaultValue={filters.sort} className={selectClass}>
              <option value="score">Signal score</option>
              <option value="change">Today&apos;s change</option>
              <option value="marketcap">Market cap</option>
              <option value="pe">Lowest P/E</option>
            </select>
          </label>

          <div className="flex items-end gap-2">
            <button type="submit" className="watchlist-btn h-9 w-full justify-center">
              <Filter className="h-4 w-4" />
              Apply filters
            </button>
            <Link
              href="/screen"
              className="inline-flex h-9 shrink-0 items-center rounded-full border border-white/[0.08] px-3 text-sm text-gray-400 transition-colors hover:text-white"
            >
              Reset
            </Link>
          </div>
        </form>
      </section>

      <section className="card overflow-hidden">
        <div className="card-head">
          <div>
            <h2 className="card-title">Results</h2>
            <p className="card-subtitle">
              {rows.length} {rows.length === 1 ? "match" : "matches"} from the
              screened universe
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-yellow-500" />
        </div>

        {rows.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <p className="empty-title">No stocks match these filters</p>
            <p className="empty-description">
              Try widening the valuation or market-cap range.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="table-header-row">
                  <th className="table-header px-5 py-3 text-left">Company</th>
                  <th className="px-4 py-3 text-left">Signal</th>
                  <th className="px-4 py-3 text-right">Score</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-right">Change</th>
                  <th className="hidden px-4 py-3 text-right md:table-cell">P/E</th>
                  <th className="hidden px-4 py-3 text-right lg:table-cell">
                    Yield
                  </th>
                  <th className="hidden px-4 py-3 text-right lg:table-cell">
                    Market cap
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.symbol} className="table-row group">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/stocks/${row.symbol}`}
                        className="flex items-center gap-3"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-[11px] font-bold text-yellow-500">
                          {row.symbol.slice(0, 2)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-gray-200 group-hover:text-white">
                            {row.name}
                          </span>
                          <span className="block text-xs text-gray-500">
                            {row.symbol}
                            {row.industry ? ` · ${row.industry}` : ""}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <SignalBadge
                        recommendation={row.analysis.recommendation}
                        compact
                      />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span
                        className={cn(
                          "font-mono text-sm font-semibold",
                          row.analysis.score >= 64
                            ? "text-green-400"
                            : row.analysis.score >= 40
                              ? "text-yellow-400"
                              : "text-red-400"
                        )}
                      >
                        {row.analysis.score}
                      </span>
                    </td>
                    <td className="table-cell px-4 py-3.5 text-right text-gray-100">
                      {row.price ? formatPrice(row.price) : "—"}
                    </td>
                    <td
                      className={cn(
                        "table-cell px-4 py-3.5 text-right",
                        row.changePercent === undefined
                          ? "text-gray-500"
                          : row.changePercent >= 0
                            ? "text-green-500"
                            : "text-red-500"
                      )}
                    >
                      {formatPercent(row.changePercent)}
                    </td>
                    <td className="hidden px-4 py-3.5 text-right text-sm text-gray-400 md:table-cell">
                      {row.peRatio ? row.peRatio.toFixed(1) : "—"}
                    </td>
                    <td className="hidden px-4 py-3.5 text-right text-sm text-gray-400 lg:table-cell">
                      {row.dividendYield
                        ? `${row.dividendYield.toFixed(2)}%`
                        : "—"}
                    </td>
                    <td className="hidden px-4 py-3.5 text-right text-sm text-gray-400 lg:table-cell">
                      {row.marketCap
                        ? `$${formatCompactNumber(row.marketCap)}`
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-gray-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Signals are rules-based estimates from public data and are not financial
        advice. Open a stock page for detailed signals and AI analysis.
      </p>
    </div>
  );
}
