import TradingViewWidget from "@/components/TradingViewWidget";
import IndexCard from "@/components/dashboard/IndexCard";
import MarketNewsGrid from "@/components/dashboard/MarketNewsGrid";
import {
  HEATMAP_WIDGET_CONFIG,
  MARKET_DATA_WIDGET_CONFIG,
  MARKET_OVERVIEW_WIDGET_CONFIG,
  TICKER_TAPE_WIDGET_CONFIG,
  TOP_STORIES_WIDGET_CONFIG,
} from "@/lib/constants";
import { getMarketIndices } from "@/lib/finnhub";
import { getNews } from "@/lib/actions/finnhub.actions";
import { getSessionUser } from "@/lib/session";
import { getFormattedTodayDate, getMarketStatus } from "@/lib/utils";

const INDEX_META = [
  { symbol: "SPY", label: "S&P 500" },
  { symbol: "QQQ", label: "Nasdaq 100" },
  { symbol: "DIA", label: "Dow Jones" },
  { symbol: "IWM", label: "Russell 2000" },
];

const STATUS_LABEL: Record<string, string> = {
  open: "Market open",
  closed: "Market closed",
  "pre-market": "Pre-market",
  "after-hours": "After hours",
};

const Home = async () => {
  const [user, indices, news] = await Promise.all([
    getSessionUser(),
    getMarketIndices(),
    getNews().catch(() => [] as MarketNewsArticle[]),
  ]);

  const scriptUrl = "https://s3.tradingview.com/external-embedding/embed-widget-";
  const marketStatus = getMarketStatus();
  const firstName = user?.name?.split(" ")[0] ?? "Investor";
  const indicesBySymbol = new Map(indices.map((index) => [index.symbol, index]));

  return (
    <div className="home-wrapper">
      <section className="animate-fade-up flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-2">Overview</p>
          <h1 className="hero-title">
            Welcome back, {firstName}
            <span className="text-yellow-500">.</span>
          </h1>
          <p className="hero-subtitle">
            Here is the market at a glance — track indices, explore the heatmap
            and catch up on the stories moving prices today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="stat-chip">
            <span
              className={
                marketStatus === "open"
                  ? "live-dot"
                  : "inline-block h-1.5 w-1.5 rounded-full bg-gray-600"
              }
            />
            {STATUS_LABEL[marketStatus]}
          </span>
          <span className="stat-chip">{getFormattedTodayDate()}</span>
        </div>
      </section>

      <div className="animate-fade-up-delay-1 ticker-tape">
        <TradingViewWidget
          scriptUrl={`${scriptUrl}ticker-tape.js`}
          config={TICKER_TAPE_WIDGET_CONFIG}
          height={56}
          className="bg-gray-800/50"
        />
      </div>

      <section className="animate-fade-up-delay-2 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {INDEX_META.map((meta) => (
          <IndexCard
            key={meta.symbol}
            label={meta.label}
            symbol={meta.symbol}
            quote={indicesBySymbol.get(meta.symbol)}
          />
        ))}
      </section>

      <section className="animate-fade-up-delay-2 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <TradingViewWidget
          title="Market overview"
          subtitle="Major indices · trailing 12 months"
          scriptUrl={`${scriptUrl}market-overview.js`}
          config={MARKET_OVERVIEW_WIDGET_CONFIG}
          className="xl:col-span-7"
          height={520}
        />
        <TradingViewWidget
          title="Top stories"
          subtitle="What is moving markets right now"
          scriptUrl={`${scriptUrl}timeline.js`}
          config={TOP_STORIES_WIDGET_CONFIG}
          className="xl:col-span-5"
          height={520}
          badge="TradingView"
        />
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <TradingViewWidget
          title="Stock heatmap"
          subtitle="S&P 500 companies by sector and market cap"
          scriptUrl={`${scriptUrl}stock-heatmap.js`}
          config={HEATMAP_WIDGET_CONFIG}
          className="xl:col-span-7"
          height={520}
          badge="S&P 500"
        />
        <TradingViewWidget
          title="Market quotes"
          subtitle="The biggest names on Wall Street"
          scriptUrl={`${scriptUrl}market-quotes.js`}
          config={MARKET_DATA_WIDGET_CONFIG}
          className="xl:col-span-5"
          height={520}
          badge="US equities"
        />
      </section>

      <MarketNewsGrid news={news} />
    </div>
  );
};

export default Home;
