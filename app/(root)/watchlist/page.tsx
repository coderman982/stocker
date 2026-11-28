import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Star, TrendingUp } from "lucide-react";
import SearchCommand from "@/components/SearchCommand";
import WatchlistTable from "@/components/WatchlistTable";
import { getWatchlistWithData } from "@/lib/actions/watchlist.actions";
import { POPULAR_STOCK_SUGGESTIONS } from "@/lib/constants";
import { getMarketIndices } from "@/lib/finnhub";
import { getSessionUser } from "@/lib/session";
import { cn, formatPercent, formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Watchlist",
  description: "Track the stocks you care about with Stocker.",
};

export default async function WatchlistPage() {
  const user = await getSessionUser();

  if (!user) redirect("/sign-in?reason=watchlist");

  const [rows, indices] = await Promise.all([
    getWatchlistWithData(),
    getMarketIndices(),
  ]);
  const popularStocks = POPULAR_STOCK_SUGGESTIONS;

  return (
    <div className="space-y-6">
      <section className="animate-fade-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-2">Your collection</p>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              Watchlist
            </h1>
            <span className="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-gray-400">
              {rows.length} {rows.length === 1 ? "stock" : "stocks"}
            </span>
          </div>
          <p className="hero-subtitle">
            {user.isGuest
              ? "Your guest watchlist is saved in this browser. Sign in to keep it across devices."
              : "Every stock you follow, with live quotes and fundamentals in one place."}
          </p>
        </div>

        <SearchCommand
          renderAs="button"
          label="Add stock"
          initialStocks={popularStocks}
        />
      </section>

      {rows.length === 0 ? (
        <section className="animate-fade-up-delay-1 card flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/5">
            <Star className="h-7 w-7 text-yellow-500" />
          </div>
          <h2 className="empty-title">Your watchlist is empty</h2>
          <p className="empty-description">
            Search for a company or ticker and hit “Add to watchlist” on any
            stock page to start tracking it here.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SearchCommand
              renderAs="button"
              label="Find your first stock"
              initialStocks={popularStocks}
            />
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] px-4 text-sm font-medium text-gray-400 transition-colors hover:border-white/[0.14] hover:text-white"
            >
              Explore markets
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      ) : (
        <div className="animate-fade-up-delay-1 grid grid-cols-1 gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <WatchlistTable initialRows={rows} />
          </div>

          <aside className="space-y-4 xl:col-span-4">
            <section className="card overflow-hidden">
              <div className="card-head">
                <div>
                  <h2 className="card-title">Market snapshot</h2>
                  <p className="card-subtitle">Major US indices right now</p>
                </div>
                <TrendingUp className="h-4 w-4 text-yellow-500" />
              </div>
              <div className="divide-y divide-white/[0.05]">
                {indices.length === 0 ? (
                  <p className="px-5 py-6 text-sm text-gray-500">
                    Live market data is unavailable. Add your Finnhub API key to
                    enable quotes.
                  </p>
                ) : (
                  indices.map((index) => (
                    <div
                      key={index.symbol}
                      className="flex items-center justify-between px-5 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-200">
                          {index.label}
                        </p>
                        <p className="text-[11px] text-gray-600">
                          {index.symbol}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-100">
                          {formatPrice(index.price)}
                        </p>
                        <p
                          className={cn(
                            "text-[11px] font-medium",
                            index.changePercent >= 0
                              ? "text-green-500"
                              : "text-red-500"
                          )}
                        >
                          {formatPercent(index.changePercent)}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="card p-5">
              <h3 className="font-display text-sm font-semibold text-gray-200">
                Quick tip
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                Press{" "}
                <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-gray-400">
                  ⌘K
                </span>{" "}
                anywhere to search stocks instantly.
              </p>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
