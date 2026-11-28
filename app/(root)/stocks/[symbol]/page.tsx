import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Globe, Star } from "lucide-react";
import TradingViewWidget from "@/components/TradingViewWidget";
import WatchlistButton from "@/components/WatchlistButton";
import {
  BASELINE_WIDGET_CONFIG,
  CANDLE_CHART_WIDGET_CONFIG,
  COMPANY_FINANCIALS_WIDGET_CONFIG,
  COMPANY_PROFILE_WIDGET_CONFIG,
  TECHNICAL_ANALYSIS_WIDGET_CONFIG,
} from "@/lib/constants";
import { getStockSnapshot } from "@/lib/finnhub";
import { isSymbolInWatchlist } from "@/lib/actions/watchlist.actions";
import { getSessionUser } from "@/lib/session";
import {
  cn,
  formatCompactNumber,
  formatPercent,
  formatPrice,
} from "@/lib/utils";

export default async function StockDetails({ params }: StockDetailsPageProps) {
  const { symbol } = await params;
  const upper = symbol.toUpperCase();

  const [snapshot, inWatchlist, user] = await Promise.all([
    getStockSnapshot(upper),
    isSymbolInWatchlist(upper),
    getSessionUser(),
  ]);

  const scriptUrl = "https://s3.tradingview.com/external-embedding/embed-widget-";
  const isUp = (snapshot.changePercent ?? 0) >= 0;

  const stats = [
    { label: "Open", value: snapshot.open ? formatPrice(snapshot.open) : "—" },
    { label: "High", value: snapshot.high ? formatPrice(snapshot.high) : "—" },
    { label: "Low", value: snapshot.low ? formatPrice(snapshot.low) : "—" },
    {
      label: "Prev close",
      value: snapshot.prevClose ? formatPrice(snapshot.prevClose) : "—",
    },
    {
      label: "52W high",
      value: snapshot.high52 ? formatPrice(snapshot.high52) : "—",
    },
    {
      label: "52W low",
      value: snapshot.low52 ? formatPrice(snapshot.low52) : "—",
    },
    {
      label: "Market cap",
      value: snapshot.marketCap ? `$${formatCompactNumber(snapshot.marketCap)}` : "—",
    },
    {
      label: "P/E ratio",
      value: snapshot.peRatio ? snapshot.peRatio.toFixed(2) : "—",
    },
    {
      label: "EPS (TTM)",
      value: snapshot.eps ? snapshot.eps.toFixed(2) : "—",
    },
    { label: "Beta", value: snapshot.beta ? snapshot.beta.toFixed(2) : "—" },
    {
      label: "Dividend yield",
      value: snapshot.dividendYield
        ? `${snapshot.dividendYield.toFixed(2)}%`
        : "—",
    },
    {
      label: "Currency",
      value: snapshot.currency ?? "USD",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="animate-fade-up flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to dashboard
        </Link>
        <span className="stat-chip">
          <span className="live-dot" />
          {snapshot.hasLiveData ? "Live quote" : "Delayed data"}
        </span>
      </div>

      <section className="animate-fade-up-delay-1 card overflow-hidden">
        <div className="flex flex-col gap-6 p-5 md:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03]">
              {snapshot.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={snapshot.logo}
                  alt={`${snapshot.name} logo`}
                  className="h-full w-full object-contain p-1.5"
                />
              ) : (
                <span className="font-display text-lg font-bold text-yellow-500">
                  {upper.slice(0, 2)}
                </span>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold tracking-tight text-white">
                  {snapshot.name}
                </h1>
                <span className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-xs font-semibold text-yellow-500">
                  {upper}
                </span>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500">
                {snapshot.exchange && <span>{snapshot.exchange}</span>}
                {snapshot.industry && (
                  <>
                    <span className="text-gray-700">·</span>
                    <span>{snapshot.industry}</span>
                  </>
                )}
                {snapshot.country && (
                  <>
                    <span className="text-gray-700">·</span>
                    <span>{snapshot.country}</span>
                  </>
                )}
                {snapshot.webUrl && (
                  <a
                    href={snapshot.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-500 transition-colors hover:text-yellow-500"
                  >
                    <Globe className="h-3 w-3" />
                    Website
                  </a>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-4xl font-bold tracking-tight text-white">
                {snapshot.price ? formatPrice(snapshot.price) : "—"}
              </div>
              <div
                className={cn(
                  "mt-1 flex items-center gap-1.5 text-sm font-semibold",
                  snapshot.changePercent === undefined
                    ? "text-gray-500"
                    : isUp
                      ? "text-green-500"
                      : "text-red-500"
                )}
              >
                {snapshot.change !== undefined && (
                  <>
                    {isUp ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    {isUp ? "+" : ""}
                    {snapshot.change.toFixed(2)}
                  </>
                )}
                {snapshot.changePercent !== undefined && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">
                    {formatPercent(snapshot.changePercent)}
                  </span>
                )}
                {!snapshot.hasLiveData && (
                  <span className="text-xs font-normal text-gray-500">
                    Live quote unavailable
                  </span>
                )}
              </div>
            </div>

            {user?.isGuest ? (
              <Link
                href="/sign-in?reason=watchlist"
                className="watchlist-btn w-full sm:w-auto"
              >
                <Star className="h-4 w-4" />
                <span>Sign in to save</span>
              </Link>
            ) : (
              <WatchlistButton
                symbol={upper}
                company={snapshot.name}
                isInWatchlist={inWatchlist}
                showTrashIcon
              />
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/[0.05] sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-r border-white/[0.05] px-4 py-3 last:border-r-0 lg:border-b-0"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
                {stat.label}
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-gray-200">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <TradingViewWidget
          title={`${upper} price chart`}
          subtitle="Candlestick · daily interval"
          scriptUrl={`${scriptUrl}advanced-chart.js`}
          config={CANDLE_CHART_WIDGET_CONFIG(upper)}
          innerClassName="custom-chart"
          className="xl:col-span-8"
          height={560}
        />

        <TradingViewWidget
          title="Technical analysis"
          subtitle="Moving averages and oscillators"
          scriptUrl={`${scriptUrl}technical-analysis.js`}
          config={TECHNICAL_ANALYSIS_WIDGET_CONFIG(upper)}
          className="xl:col-span-4"
          height={420}
          badge="1 hour"
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <TradingViewWidget
          title="Company profile"
          subtitle="Overview, key people and sector"
          scriptUrl={`${scriptUrl}company-profile.js`}
          config={COMPANY_PROFILE_WIDGET_CONFIG(upper)}
          className="xl:col-span-4"
          height={440}
          badge="Profile"
        />

        <TradingViewWidget
          title="Financials"
          subtitle="Income statement, balance sheet and cash flow"
          scriptUrl={`${scriptUrl}financials.js`}
          config={COMPANY_FINANCIALS_WIDGET_CONFIG(upper)}
          className="xl:col-span-8"
          height={440}
          badge="Reported"
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <TradingViewWidget
          title="Baseline performance"
          subtitle="Price vs. baseline"
          scriptUrl={`${scriptUrl}advanced-chart.js`}
          config={BASELINE_WIDGET_CONFIG(upper)}
          innerClassName="custom-chart"
          className="xl:col-span-12"
          height={420}
          badge="1D"
        />
      </section>
    </div>
  );
}
