"use client";

import { useState, useTransition } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Info,
  Loader2,
  Minus,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import SignalBadge from "@/components/analysis/SignalBadge";
import { generateStockAnalysis } from "@/lib/actions/analysis.actions";
import type { StockAnalysis } from "@/lib/analysis";
import { cn } from "@/lib/utils";

type GeneratedAnalysis = {
  narrative: string;
  source: "ai" | "rules";
  note?: string;
  generatedAt: string;
};

export default function AnalysisPanel({
  symbol,
  analysis,
}: {
  symbol: string;
  analysis: StockAnalysis;
}) {
  const [generated, setGenerated] = useState<GeneratedAnalysis | null>(null);
  const [pending, startTransition] = useTransition();

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateStockAnalysis(symbol);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setGenerated({
        narrative: result.narrative,
        source: result.source,
        note: result.note,
        generatedAt: result.generatedAt,
      });
    });
  };

  return (
    <section className="card p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Analysis</p>
          <h2 className="font-display text-lg font-semibold text-white">
            Buy / sell signals
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Score built from price action, valuation, profitability and risk
          </p>
        </div>
        <SignalBadge recommendation={analysis.recommendation} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 lg:col-span-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
            Signal score
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className="font-display text-5xl font-bold text-white">
              {analysis.score}
            </span>
            <span className="pb-1.5 text-sm text-gray-500">/ 100</span>
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                analysis.score >= 64
                  ? "bg-green-500"
                  : analysis.score >= 40
                    ? "bg-yellow-500"
                    : "bg-red-500"
              )}
              style={{ width: `${analysis.score}%` }}
            />
          </div>
          <div className="mt-4 space-y-2 text-xs text-gray-500">
            <div className="flex items-center justify-between">
              <span>Confidence</span>
              <span className="font-medium text-gray-300">
                {analysis.confidence}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Data points</span>
              <span className="font-medium text-gray-300">
                {analysis.dataPoints}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Quote</span>
              <span className="font-medium text-gray-300">
                {analysis.hasLiveData ? "Live" : "Unavailable"}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-2">
            {analysis.signals.length === 0 ? (
              <p className="text-sm text-gray-500">
                Not enough data to calculate individual signals for this stock.
              </p>
            ) : (
              analysis.signals.map((signal, index) => (
                <div
                  key={`${signal.label}-${index}`}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-3"
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                      signal.impact === "positive"
                        ? "bg-green-500/10 text-green-400"
                        : signal.impact === "negative"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-white/[0.05] text-gray-400"
                    )}
                  >
                    {signal.impact === "positive" ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : signal.impact === "negative" ? (
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    ) : (
                      <Minus className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-gray-200">
                        {signal.label}
                      </p>
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold",
                          signal.points > 0
                            ? "text-green-400"
                            : signal.points < 0
                              ? "text-red-400"
                              : "text-gray-500"
                        )}
                      >
                        {signal.points > 0 ? "+" : ""}
                        {signal.points}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                      {signal.detail}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-white/[0.05] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-yellow-500" />
            <h3 className="text-sm font-semibold text-gray-200">
              AI research summary
            </h3>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={pending}
            className="watchlist-btn"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>{pending ? "Analyzing..." : "Generate AI analysis"}</span>
          </button>
        </div>

        {generated ? (
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="stat-chip">
                {generated.source === "ai" ? "Gemini" : "Rules-based"}
              </span>
              <span className="text-[11px] text-gray-600">
                {new Date(generated.generatedAt).toLocaleString()}
              </span>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-gray-300">
              {generated.narrative.split(/\n{2,}/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {generated.note && (
              <p className="mt-3 text-xs text-yellow-500/80">{generated.note}</p>
            )}
          </div>
        ) : (
          <p className="mt-3 text-sm text-gray-500">
            Get a plain-English view of the signals above. Requires
            GEMINI_API_KEY; otherwise the rules-based summary is used.
          </p>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-gray-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Signals are generated from public market data and are educational only,
        not financial advice.
      </p>
    </section>
  );
}
