"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Loader2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { deletePriceAlert } from "@/lib/actions/alert.actions";
import { cn, formatPrice } from "@/lib/utils";

export default function AlertsList({ alerts }: { alerts: PriceAlertView[] }) {
  const [removing, setRemoving] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const router = useRouter();

  if (alerts.length === 0) {
    return (
      <div className="px-5 py-14 text-center">
        <Bell className="mx-auto mb-3 h-7 w-7 text-gray-700" />
        <p className="empty-title">No active alerts</p>
        <p className="empty-description">
          Create one above and we will email you when the price crosses your
          threshold.
        </p>
      </div>
    );
  }

  const handleDelete = (id: string, symbol: string) => {
    setRemoving(id);
    startTransition(async () => {
      const result = await deletePriceAlert(id);
      if (result.success) {
        toast.success(`${symbol} alert deleted`);
        router.refresh();
      } else {
        toast.error(result.error ?? "Could not delete alert");
      }
      setRemoving(null);
    });
  };

  return (
    <div className="divide-y divide-white/[0.05]">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                alert.direction === "upper"
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              )}
            >
              {alert.direction === "upper" ? (
                <ArrowUpRight className="h-4 w-4" />
              ) : (
                <ArrowDownRight className="h-4 w-4" />
              )}
            </span>
            <div className="min-w-0">
              <Link
                href={`/stocks/${alert.symbol}`}
                className="block truncate text-sm font-medium text-gray-200 hover:text-white"
              >
                {alert.name}
              </Link>
              <p className="truncate text-xs text-gray-500">
                {alert.symbol} · {alert.company} ·{" "}
                {alert.direction === "upper" ? "rises above" : "falls below"}{" "}
                {formatPrice(alert.threshold)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="stat-chip">Active</span>
            <button
              type="button"
              onClick={() => handleDelete(alert.id, alert.symbol)}
              disabled={removing === alert.id}
              aria-label={`Delete ${alert.symbol} alert`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
            >
              {removing === alert.id ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
