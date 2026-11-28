"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { removeFromWatchlist } from "@/lib/actions/watchlist.actions";
import {
  cn,
  formatCompactNumber,
  formatPercent,
  formatPrice,
} from "@/lib/utils";

export default function WatchlistTable({
  initialRows,
}: {
  initialRows: WatchlistRow[];
}) {
  const [rows, setRows] = useState(initialRows);
  const [removing, setRemoving] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const router = useRouter();

  const handleRemove = (symbol: string) => {
    setRemoving(symbol);
    startTransition(async () => {
      const result = await removeFromWatchlist(symbol);
      if (result.success) {
        setRows((current) => current.filter((row) => row.symbol !== symbol));
        toast.success(`${symbol} removed from watchlist`);
        router.refresh();
      } else {
        toast.error(result.error ?? "Could not remove stock");
      }
      setRemoving(null);
    });
  };

  return (
    <div className="watchlist-table">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="table-header-row">
              <th className="table-header px-5 py-3 text-left">Company</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Change</th>
              <th className="hidden px-4 py-3 text-right md:table-cell">
                Market cap
              </th>
              <th className="hidden px-4 py-3 text-right lg:table-cell">P/E</th>
              <th className="px-5 py-3 text-right">Remove</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isUp = (row.changePercent ?? 0) >= 0;
              return (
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
                          {row.company}
                        </span>
                        <span className="block text-xs text-gray-500">
                          {row.symbol}
                          {row.exchange ? ` · ${row.exchange}` : ""}
                        </span>
                      </span>
                    </Link>
                  </td>
                  <td className="table-cell px-4 py-3.5 text-right text-gray-100">
                    {row.price ? formatPrice(row.price) : "—"}
                  </td>
                  <td
                    className={cn(
                      "table-cell px-4 py-3.5 text-right",
                      row.changePercent === undefined
                        ? "text-gray-500"
                        : isUp
                          ? "text-green-500"
                          : "text-red-500"
                    )}
                  >
                    <div className="flex flex-col items-end">
                      <span>{formatPercent(row.changePercent)}</span>
                      {row.change !== undefined && (
                        <span className="text-[11px] opacity-70">
                          {row.change > 0 ? "+" : ""}
                          {row.change.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3.5 text-right text-sm text-gray-400 md:table-cell">
                    {row.marketCap ? `$${formatCompactNumber(row.marketCap)}` : "—"}
                  </td>
                  <td className="hidden px-4 py-3.5 text-right text-sm text-gray-400 lg:table-cell">
                    {row.peRatio ? row.peRatio.toFixed(2) : "—"}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemove(row.symbol)}
                      disabled={removing === row.symbol}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                      aria-label={`Remove ${row.symbol} from watchlist`}
                    >
                      {removing === row.symbol ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
