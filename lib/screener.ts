import { unstable_cache } from "next/cache";
import type { Recommendation, StockAnalysis } from "@/lib/analysis";
import { analyzeSnapshot } from "@/lib/analysis";
import { SCREENER_UNIVERSE, STOCK_METADATA } from "@/lib/constants";
import { getStockSnapshot } from "@/lib/finnhub";

export type ScreenerRow = {
  symbol: string;
  name: string;
  industry?: string;
  price?: number;
  changePercent?: number;
  marketCap?: number;
  peRatio?: number;
  dividendYield?: number;
  beta?: number;
  analysis: StockAnalysis;
};

export type ScreenerFilters = {
  query: string;
  industry: string;
  marketCap: string;
  maxPe: string;
  minDividend: string;
  signal: string;
  sort: string;
};

export const EMPTY_SCREENER_FILTERS: ScreenerFilters = {
  query: "",
  industry: "",
  marketCap: "",
  maxPe: "",
  minDividend: "",
  signal: "",
  sort: "score",
};

export const getScreenerUniverse = unstable_cache(
  async (): Promise<ScreenerRow[]> => {
    const rows = await Promise.all(
      SCREENER_UNIVERSE.map(async (symbol) => {
        const snapshot = await getStockSnapshot(
          symbol,
          STOCK_METADATA[symbol]?.name
        );

        return {
          symbol: snapshot.symbol,
          name: snapshot.name,
          industry: snapshot.industry,
          price: snapshot.price,
          changePercent: snapshot.changePercent,
          marketCap: snapshot.marketCap,
          peRatio: snapshot.peRatio,
          dividendYield: snapshot.dividendYield,
          beta: snapshot.beta,
          analysis: analyzeSnapshot(snapshot),
        } satisfies ScreenerRow;
      })
    );

    return rows;
  },
  ["screener-universe-v1"],
  { revalidate: 300 }
);

const isBuy = (recommendation: Recommendation) =>
  recommendation === "Buy" || recommendation === "Strong Buy";
const isSell = (recommendation: Recommendation) =>
  recommendation === "Sell" || recommendation === "Strong Sell";

export function filterScreenerRows(
  rows: ScreenerRow[],
  filters: ScreenerFilters
): ScreenerRow[] {
  const query = filters.query.trim().toLowerCase();
  const minMarketCap =
    filters.marketCap === "large"
      ? 10_000_000_000
      : filters.marketCap === "mid"
        ? 1_000_000_000
        : 0;
  const peLimit = filters.maxPe ? Number(filters.maxPe) : undefined;
  const dividendLimit = filters.minDividend
    ? Number(filters.minDividend)
    : undefined;

  const filtered = rows.filter((row) => {
    if (
      query &&
      !row.symbol.toLowerCase().includes(query) &&
      !row.name.toLowerCase().includes(query)
    ) {
      return false;
    }
    if (
      filters.industry &&
      row.industry?.toLowerCase() !== filters.industry.toLowerCase()
    ) {
      return false;
    }
    if (row.marketCap !== undefined && row.marketCap < minMarketCap) return false;
    if (minMarketCap > 0 && row.marketCap === undefined) return false;
    if (peLimit !== undefined) {
      if (row.peRatio === undefined || row.peRatio <= 0 || row.peRatio > peLimit)
        return false;
    }
    if (dividendLimit !== undefined) {
      if (
        row.dividendYield === undefined ||
        row.dividendYield < dividendLimit
      ) {
        return false;
      }
    }
    if (filters.signal === "buy" && !isBuy(row.analysis.recommendation))
      return false;
    if (filters.signal === "hold" && row.analysis.recommendation !== "Hold")
      return false;
    if (filters.signal === "sell" && !isSell(row.analysis.recommendation))
      return false;
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case "change":
      sorted.sort((a, b) => (b.changePercent ?? -999) - (a.changePercent ?? -999));
      break;
    case "marketcap":
      sorted.sort((a, b) => (b.marketCap ?? 0) - (a.marketCap ?? 0));
      break;
    case "pe":
      sorted.sort((a, b) => (a.peRatio ?? Number.MAX_SAFE_INTEGER) - (b.peRatio ?? Number.MAX_SAFE_INTEGER));
      break;
    default:
      sorted.sort((a, b) => b.analysis.score - a.analysis.score);
  }

  return sorted;
}
