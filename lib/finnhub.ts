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
};

export type FinnhubMetrics = {
  metric?: Record<string, number | null>;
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
  logo?: string;
  webUrl?: string;
  currency?: string;
  country?: string;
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

export const getQuote = (symbol: string) =>
  finnhubFetch<FinnhubQuote>(
    `/quote?symbol=${encodeURIComponent(symbol.toUpperCase())}`,
    60
  );

export const getProfile = (symbol: string) =>
  finnhubFetch<FinnhubProfile>(
    `/stock/profile2?symbol=${encodeURIComponent(symbol.toUpperCase())}`,
    3600
  );

export const getBasicFinancials = (symbol: string) =>
  finnhubFetch<FinnhubMetrics>(
    `/stock/metric?symbol=${encodeURIComponent(symbol.toUpperCase())}&metric=all`,
    3600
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

export async function getStockSnapshot(symbol: string): Promise<StockSnapshot> {
  const upper = symbol.toUpperCase();
  const [quote, profile, financials] = await Promise.all([
    getQuote(upper),
    getProfile(upper),
    getBasicFinancials(upper),
  ]);

  const metric = financials?.metric ?? {};
  const hasLiveData = Boolean(quote && quote.c && quote.c > 0);

  return {
    symbol: upper,
    name: profile?.name ?? upper,
    exchange: profile?.exchange,
    industry: profile?.finnhubIndustry,
    logo: profile?.logo,
    webUrl: profile?.weburl,
    currency: profile?.currency ?? "USD",
    country: profile?.country,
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
