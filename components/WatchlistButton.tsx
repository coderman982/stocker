"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "@/lib/actions/watchlist.actions";
import { cn } from "@/lib/utils";

const WatchlistButton = ({
  symbol,
  company,
  isInWatchlist,
  showTrashIcon = false,
  type = "button",
  onWatchlistChange,
}: WatchlistButtonProps) => {
  const [added, setAdded] = useState<boolean>(!!isInWatchlist);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const label = useMemo(() => {
    if (type === "icon") return "";
    return added ? "Remove from watchlist" : "Add to watchlist";
  }, [added, type]);

  const handleClick = () => {
    const next = !added;

    startTransition(async () => {
      const result = next
        ? await addToWatchlist(symbol, company)
        : await removeFromWatchlist(symbol);

      if (!result.success) {
        toast.error(result.error ?? "Something went wrong");
        return;
      }

      setAdded(next);
      onWatchlistChange?.(symbol, next);
      toast.success(
        next ? `${symbol} added to your watchlist` : `${symbol} removed`
      );
      router.refresh();
    });
  };

  if (type === "icon") {
    return (
      <button
        type="button"
        title={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
        aria-label={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
        className={cn("watchlist-icon-btn", added && "watchlist-icon-added")}
        onClick={handleClick}
        disabled={pending}
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Star className={cn("h-4 w-4", added && "fill-current")} />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={cn(
        "watchlist-btn",
        added && "watchlist-remove",
        "w-full sm:w-auto"
      )}
      onClick={handleClick}
      disabled={pending}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : showTrashIcon && added ? (
        <Trash2 className="h-4 w-4" />
      ) : (
        <Star className={cn("h-4 w-4", added && "fill-current")} />
      )}
      <span>{pending ? "Updating..." : label}</span>
    </button>
  );
};

export default WatchlistButton;
