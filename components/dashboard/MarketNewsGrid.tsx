import { ArrowUpRight } from "lucide-react";
import { formatTimeAgo } from "@/lib/utils";

export default function MarketNewsGrid({ news }: { news: MarketNewsArticle[] }) {
  if (!news.length) return null;

  return (
    <section className="animate-fade-up-delay-3">
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-1">Market pulse</p>
          <h2 className="font-display text-xl font-semibold text-white md:text-2xl">
            Latest market news
          </h2>
        </div>
        <p className="text-xs text-gray-500">
          Curated headlines from Finnhub · updated every 5 minutes
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {news.slice(0, 6).map((article) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="news-item group"
          >
            {article.image ? (
              <div className="relative mb-4 h-36 overflow-hidden rounded-xl bg-gray-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
              </div>
            ) : null}

            <div className="mb-3 flex items-center gap-2">
              <span className="news-tag mb-0!">{article.category || "markets"}</span>
              <span className="text-[11px] text-gray-500">
                {article.source}
              </span>
              <span className="ml-auto text-[11px] text-gray-600">
                {formatTimeAgo(article.datetime)}
              </span>
            </div>

            <h3 className="news-title">{article.headline}</h3>
            <p className="news-summary">{article.summary}</p>

            <span className="news-cta mt-auto inline-flex items-center gap-1">
              Read story
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
