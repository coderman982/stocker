"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createPriceAlert } from "@/lib/actions/alert.actions";

const fieldClass =
  "h-9 w-full rounded-lg border border-white/[0.08] bg-gray-900/60 px-3 text-sm text-gray-200 outline-none transition-colors placeholder:text-gray-600 focus:border-yellow-500/50";

export default function AlertForm({
  symbol,
  company,
}: {
  symbol?: string;
  company?: string;
}) {
  const presetSymbol = Boolean(symbol);
  const [ticker, setTicker] = useState(symbol ?? "");
  const [name, setName] = useState("");
  const [direction, setDirection] = useState<PriceAlertDirection>("upper");
  const [threshold, setThreshold] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    startTransition(async () => {
      const result = await createPriceAlert({
        symbol: presetSymbol ? symbol! : ticker,
        company: company ?? "",
        name,
        direction,
        threshold: Number(threshold),
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(`Alert created for ${presetSymbol ? symbol : ticker.toUpperCase()}`);
      setThreshold("");
      setName("");
      if (!presetSymbol) setTicker("");
      router.refresh();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
            Symbol
          </span>
          <input
            value={presetSymbol ? symbol : ticker}
            onChange={(event) => setTicker(event.target.value.toUpperCase())}
            disabled={presetSymbol}
            placeholder="e.g. AAPL"
            required
            className={`${fieldClass} font-mono disabled:opacity-60`}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
            Condition
          </span>
          <select
            value={direction}
            onChange={(event) =>
              setDirection(event.target.value as PriceAlertDirection)
            }
            className={fieldClass}
          >
            <option value="upper">Price rises above</option>
            <option value="lower">Price falls below</option>
          </select>
        </label>

        <label className="space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
            Threshold (USD)
          </span>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={threshold}
            onChange={(event) => setThreshold(event.target.value)}
            placeholder="0.00"
            required
            className={fieldClass}
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600">
            Name (optional)
          </span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Take profit"
            maxLength={80}
            className={fieldClass}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="watchlist-btn w-full justify-center"
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Bell className="h-4 w-4" />
        )}
        <span>{pending ? "Creating..." : "Create alert"}</span>
      </button>
    </form>
  );
}
