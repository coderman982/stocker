import { cache } from "react";
import { unstable_cache } from "next/cache";
import { COUNTRY_STOCK_GROUPS, STOCK_METADATA } from "@/lib/constants";

const FINNHUB_BASE_URL =
  process.env.FINNHUB_BASE_URL ?? "https://finnhub.io/api/v1";

const FINNHUB_API_KEY =
  process.env.FINNHUB_API_KEY ?? process.env.NEXT_PUBLIC_FINNHUB_API_KEY ?? "";

export const hasFinnhubKey = () => Boolean(FINNHUB_API_KEY);

async function finnhubFetch<T>(
  path: string,
  revalidateSeconds = 300
): Promise<T | null> {
  if (!FINNHUB_API_KEY) return null;

  const separator = path.includes("?") ? "&" : "?";
  const url = `${FINNHUB_BASE_URL}${path}${separator}token=${FINNHUB_API_KEY}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: revalidateSeconds },
      signal: AbortSignal.timeout(8_000),
    });

    if (!res.ok) {
      console.error(`Finnhub request failed (${res.status}): ${path}`);
      return null;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error(`Finnhub request error: ${path}`, error);
    return null;
  }
}

function isoDateOffset(days: number) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function normalizeText(value?: string) {
  return value?.toLowerCase().replace(/[^a-z0-9]/g, "") ?? "";
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export type FinnhubQuote = {
  c?: number;
  d?: number | null;
  dp?: number | null;
  h?: number;
  l?: number;
  o?: number;
  pc?: number;
  t?: number;
};

export type FinnhubProfile = {
  name?: string;
  ticker?: string;
  exchange?: string;
  finnhubIndustry?: string;
  marketCapitalization?: number;
  logo?: string;
  weburl?: string;
  currency?: string;
  ipo?: string;
  country?: string;
  shareOutstanding?: number;
  description?: string;
  phone?: string;
  employeeTotal?: number;
};

export type FinnhubMetrics = {
  metric?: Record<string, number | null>;
};

export type FinnhubIpoEvent = {
  date?: string;
  exchange?: string | null;
  name?: string;
  numberOfShares?: number | null;
  price?: string | null;
  status?: string;
  symbol?: string | null;
  totalSharesValue?: number | null;
};

export type FinnhubIpoCalendar = {
  ipoCalendar?: FinnhubIpoEvent[];
};

export type SymbolSearchResult = {
  symbol: string;
  description: string;
  displaySymbol?: string;
  type?: string;
};

export type SymbolSearchResponse = {
  count?: number;
  result?: SymbolSearchResult[];
};

export type MarketIndex = {
  symbol: string;
  label: string;
  price: number;
  change: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  open: number;
  prevClose: number;
};

export type StockSnapshot = {
  symbol: string;
  name: string;
  exchange?: string;
  industry?: string;
  description?: string;
  logo?: string;
  webUrl?: string;
  currency?: string;
  country?: string;
  employees?: number;
  phone?: string;
  ipoDate?: string;
  ipoStatus?: string;
  ipoPrice?: string;
  price?: number;
  change?: number;
  changePercent?: number;
  open?: number;
  high?: number;
  low?: number;
  prevClose?: number;
  marketCap?: number;
  peRatio?: number;
  eps?: number;
  beta?: number;
  high52?: number;
  low52?: number;
  dividendYield?: number;
  hasLiveData: boolean;
};

export const getQuote = cache((symbol: string) =>
  finnhubFetch<FinnhubQuote>(
    `/quote?symbol=${encodeURIComponent(symbol.toUpperCase())}`,
    60
  )
);

export const getProfile = cache((symbol: string) =>
  finnhubFetch<FinnhubProfile>(
    `/stock/profile2?symbol=${encodeURIComponent(symbol.toUpperCase())}`,
    3600
  )
);

export const getBasicFinancials = cache((symbol: string) =>
  finnhubFetch<FinnhubMetrics>(
    `/stock/metric?symbol=${encodeURIComponent(symbol.toUpperCase())}&metric=all`,
    3600
  )
);

export const searchSymbols = cache((query: string) =>
  finnhubFetch<SymbolSearchResponse>(
    `/search?q=${encodeURIComponent(query.trim())}`,
    900
  )
);

export const getIpoCalendar = cache(() =>
  finnhubFetch<FinnhubIpoCalendar>(
    `/calendar/ipo?from=${isoDateOffset(-365)}&to=${isoDateOffset(365)}`,
    21600
  )
);

export type BrowseStockInfo = {
  symbol: string;
  name: string;
  exchange?: string;
  industry?: string;
  marketCap?: number;
};

export const getBrowseStockInfo = unstable_cache(
  async (countryCode: string): Promise<BrowseStockInfo[]> => {
    const requested = countryCode.trim().toUpperCase();
    const group =
      COUNTRY_STOCK_GROUPS.find((item) => item.code === requested) ??
      COUNTRY_STOCK_GROUPS[0];

    return Promise.all(
      group.symbols.map(async (symbol) => {
        const profile = await getProfile(symbol);
        const known = STOCK_METADATA[symbol];

        return {
          symbol,
          name: profile?.name || known?.name || symbol,
          exchange: profile?.exchange || known?.exchange,
          industry: profile?.finnhubIndustry || known?.industry,
          marketCap: profile?.marketCapitalization
            ? profile.marketCapitalization * 1_000_000
            : undefined,
        };
      })
    );
  },
  ["browse-stock-info"],
  { revalidate: 900, tags: ["browse-stock-info"] }
);

const INDEX_SYMBOLS = [
  { symbol: "SPY", label: "S&P 500" },
  { symbol: "QQQ", label: "Nasdaq 100" },
  { symbol: "DIA", label: "Dow Jones" },
  { symbol: "IWM", label: "Russell 2000" },
];

export async function getMarketIndices(): Promise<MarketIndex[]> {
  const results = await Promise.all(
    INDEX_SYMBOLS.map(async ({ symbol, label }) => {
      const quote = await getQuote(symbol);
      if (!quote || !quote.c || quote.c <= 0) return null;

      return {
        symbol,
        label,
        price: quote.c,
        change: quote.d ?? 0,
        changePercent: quote.dp ?? 0,
        dayHigh: quote.h ?? quote.c,
        dayLow: quote.l ?? quote.c,
        open: quote.o ?? quote.c,
        prevClose: quote.pc ?? quote.c,
      } satisfies MarketIndex;
    })
  );

  return results.filter((item): item is MarketIndex => item !== null);
}

export const resolveStockSymbol = cache(async (query: string) => {
  const trimmed = safeDecode(query).trim();
  const upper = trimmed.toUpperCase();

  if (upper.startsWith("IPO-")) {
    const ipoName = trimmed.slice(4).replace(/-/g, " ");
    const calendar = await getIpoCalendar();
    const match = calendar?.ipoCalendar?.find(
      (event) => normalizeText(event.name) === normalizeText(ipoName)
    );
    return { symbol: (match?.symbol || upper).toUpperCase(), name: match?.name };
  }

  const known = STOCK_METADATA[upper];
  if (known || /^[A-Z0-9][A-Z0-9.\-:^]{0,14}$/.test(upper)) {
    return { symbol: upper, name: known?.name };
  }

  if (!hasFinnhubKey()) return { symbol: upper };

  const [search, calendar] = await Promise.all([
    searchSymbols(trimmed),
    getIpoCalendar(),
  ]);

  const searchMatch =
    search?.result?.find(
      (item) =>
        normalizeText(item.description) === normalizeText(trimmed) ||
        item.symbol.toUpperCase() === upper ||
        item.displaySymbol?.toUpperCase() === upper
    ) ?? search?.result?.[0];

  const ipoMatch = calendar?.ipoCalendar?.find(
    (event) =>
      normalizeText(event.name) === normalizeText(trimmed) ||
      event.symbol?.toUpperCase() === upper
  );

  return {
    symbol: (ipoMatch?.symbol ?? searchMatch?.symbol ?? upper).toUpperCase(),
    name: searchMatch?.description ?? ipoMatch?.name,
  };
});

export async function getStockSnapshot(
  symbol: string,
  fallbackName?: string
): Promise<StockSnapshot> {
  const upper = safeDecode(symbol).trim().toUpperCase();
  const known = STOCK_METADATA[upper];

  const [quote, profile, financials, ipoCalendar] = await Promise.all([
    getQuote(upper),
    getProfile(upper),
    getBasicFinancials(upper),
    getIpoCalendar(),
  ]);

  const ipo =
    ipoCalendar?.ipoCalendar?.find(
      (event) => event.symbol?.toUpperCase() === upper
    ) ??
    (known
      ? ipoCalendar?.ipoCalendar?.find(
          (event) => normalizeText(event.name) === normalizeText(known.name)
        )
      : undefined) ??
    (fallbackName
      ? ipoCalendar?.ipoCalendar?.find(
          (event) => normalizeText(event.name) === normalizeText(fallbackName)
        )
      : undefined);

  const metric = financials?.metric ?? {};
  const hasLiveData = Boolean(quote && quote.c && quote.c > 0);

  return {
    symbol: upper,
    name: profile?.name ?? known?.name ?? ipo?.name ?? fallbackName ?? upper,
    exchange: profile?.exchange ?? ipo?.exchange ?? known?.exchange,
    industry: profile?.finnhubIndustry ?? known?.industry,
    description: profile?.description,
    logo: profile?.logo,
    webUrl: profile?.weburl,
    currency: profile?.currency ?? "USD",
    country: profile?.country,
    employees: profile?.employeeTotal,
    phone: profile?.phone,
    ipoDate: profile?.ipo ?? ipo?.date,
    ipoStatus: ipo?.status,
    ipoPrice: ipo?.price ?? undefined,
    price: hasLiveData ? quote?.c : undefined,
    change: hasLiveData ? quote?.d ?? undefined : undefined,
    changePercent: hasLiveData ? quote?.dp ?? undefined : undefined,
    open: quote?.o,
    high: quote?.h,
    low: quote?.l,
    prevClose: quote?.pc,
    marketCap: profile?.marketCapitalization
      ? profile.marketCapitalization * 1_000_000
      : undefined,
    peRatio: metric.peTTM ?? metric.peBasicExclExtraTTM ?? undefined,
    eps: metric.epsTTM ?? metric.epsBasicExclExtraItemsTTM ?? undefined,
    beta: metric.beta ?? undefined,
    high52: metric["52WeekHigh"] ?? undefined,
    low52: metric["52WeekLow"] ?? undefined,
    dividendYield: metric.dividendYieldIndicatedAnnual ?? undefined,
    hasLiveData,
  };
}
