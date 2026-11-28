import type { Recommendation } from "@/lib/analysis";
import { cn } from "@/lib/utils";

export const recommendationClass = (recommendation: Recommendation) => {
  if (recommendation === "Strong Buy" || recommendation === "Buy")
    return "border-green-500/25 bg-green-500/10 text-green-400";
  if (recommendation === "Strong Sell" || recommendation === "Sell")
    return "border-red-500/25 bg-red-500/10 text-red-400";
  return "border-yellow-500/25 bg-yellow-500/10 text-yellow-400";
};

export default function SignalBadge({
  recommendation,
  compact = false,
}: {
  recommendation: Recommendation;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-semibold",
        compact ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        recommendationClass(recommendation)
      )}
    >
      {recommendation}
    </span>
  );
}
