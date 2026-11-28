import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { MarketIndex } from "@/lib/finnhub";
import { cn, formatPercent, formatPrice } from "@/lib/utils";

export default function IndexCard({
  label,
  symbol,
  quote,
}: {
  label: string;
  symbol: string;
  quote?: MarketIndex;
}) {
  const isUp = (quote?.change ?? 0) >= 0;
  const range = quote ? quote.dayHigh - quote.dayLow : 0;
  const position =
    quote && range > 0
      ? Math.min(96, Math.max(4, ((quote.price - quote.dayLow) / range) * 100))
      : 50;

  return (
    <article className="card group relative overflow-hidden p-5 transition-colors hover:border-yellow-500/20">
      <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-yellow-500/[0.05] blur-2xl transition-opacity group-hover:opacity-100" />

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-300">{label}</span>
        <span className="rounded-md bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-gray-500">
          {symbol}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <span className="font-display text-2xl font-bold tracking-tight text-white">
          {quote ? formatPrice(quote.price) : "—"}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
            quote
              ? isUp
                ? "bg-green-500/10 text-green-500"
                : "bg-red-500/10 text-red-500"
              : "bg-white/[0.04] text-gray-500"
          )}
        >
          {quote ? (
            isUp ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )
          ) : null}
          {quote ? formatPercent(quote.changePercent) : "No data"}
        </span>
      </div>

      <div className="mt-4">
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-teal-400/40 to-yellow-500"
            style={{ width: `${position}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-gray-600">
          <span>{quote ? formatPrice(quote.dayLow) : "—"}</span>
          <span className="text-gray-500">Day range</span>
          <span>{quote ? formatPrice(quote.dayHigh) : "—"}</span>
        </div>
      </div>
    </article>
  );
}
