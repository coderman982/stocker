'use server';

import { getDateRange, validateArticle, formatArticle } from '@/lib/utils';
import {
    COUNTRY_STOCK_GROUPS,
    POPULAR_STOCK_SUGGESTIONS,
    STOCK_METADATA,
} from '@/lib/constants';
import {
    getBrowseStockInfo,
    getIpoCalendar,
    hasFinnhubKey,
    searchSymbols,
    type SymbolSearchResult,
    type FinnhubIpoEvent,
    type BrowseStockInfo,
} from '@/lib/finnhub';
import { getSessionUser } from '@/lib/session';
import { getWatchlistSymbolsByUser } from '@/lib/watchlist.server';
import { cache } from 'react';

const FINNHUB_BASE_URL =
  process.env.FINNHUB_BASE_URL ?? 'https://finnhub.io/api/v1';

function getFinnhubToken() {
  return process.env.FINNHUB_API_KEY ?? process.env.NEXT_PUBLIC_FINNHUB_API_KEY ?? '';
}

function normalizeStockText(value?: string) {
  return value?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? '';
}

function slugifyStockName(name?: string) {
  return (
    name
      ?.toUpperCase()
      .replace(/[^A-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'IPO'
  );
}

function mapSearchResult(
  result: SymbolSearchResult
): StockWithWatchlistStatus | null {
  const symbol = (result.symbol || result.displaySymbol || '').toUpperCase().trim();
  if (!symbol) return null;

  return {
    symbol,
    name: result.description || symbol,
    exchange: STOCK_METADATA[symbol]?.exchange ?? '',
    type: result.type || 'Stock',
    isInWatchlist: false,
  };
}

function mapIpoEvent(event: FinnhubIpoEvent): StockWithWatchlistStatus | null {
  const name = event.name?.trim();
  if (!name) return null;

  const symbol = (event.symbol || `IPO-${slugifyStockName(name)}`).toUpperCase();

  return {
    symbol,
    name,
    exchange: event.exchange || '',
    type: event.status ? `IPO · ${event.status}` : 'IPO',
    description: event.price ? `Expected price ${event.price}` : undefined,
    ipoDate: event.date,
    ipoStatus: event.status,
    ipoPrice: event.price ?? undefined,
    isInWatchlist: false,
  };
}

async function fetchJSON<T>(url: string, revalidateSeconds?: number): Promise<T> {
  const options: RequestInit & { next?: { revalidate?: number } } = revalidateSeconds
    ? { cache: 'force-cache', next: { revalidate: revalidateSeconds } }
    : { cache: 'no-store' };

  const res = await fetch(url, { ...options, signal: AbortSignal.timeout(8_000) });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Fetch failed ${res.status}: ${text}`);
  }
  return (await res.json()) as T;
}

export async function getNews(symbols?: string[]): Promise<MarketNewsArticle[]> {
  try {
    const range = getDateRange(5);
    const token = getFinnhubToken();
    if (!token) {
      throw new Error('FINNHUB API key is not configured');
    }
    const cleanSymbols = (symbols || [])
      .map((s) => s?.trim().toUpperCase())
      .filter((s): s is string => Boolean(s));

    const maxArticles = 6;

    // If we have symbols, try to fetch company news per symbol and round-robin select
    if (cleanSymbols.length > 0) {
      const perSymbolArticles: Record<string, RawNewsArticle[]> = {};

      await Promise.all(
        cleanSymbols.map(async (sym) => {
          try {
            const url = `${FINNHUB_BASE_URL}/company-news?symbol=${encodeURIComponent(sym)}&from=${range.from}&to=${range.to}&token=${token}`;
            const articles = await fetchJSON<RawNewsArticle[]>(url, 300);
            perSymbolArticles[sym] = (articles || []).filter(validateArticle);
          } catch (e) {
            console.error('Error fetching company news for', sym, e);
            perSymbolArticles[sym] = [];
          }
        })
      );

      const collected: MarketNewsArticle[] = [];
      // Round-robin up to 6 picks
      for (let round = 0; round < maxArticles; round++) {
        for (let i = 0; i < cleanSymbols.length; i++) {
          const sym = cleanSymbols[i];
          const list = perSymbolArticles[sym] || [];
          if (list.length === 0) continue;
          const article = list.shift();
          if (!article || !validateArticle(article)) continue;
          collected.push(formatArticle(article, true, sym, round));
          if (collected.length >= maxArticles) break;
        }
        if (collected.length >= maxArticles) break;
      }

      if (collected.length > 0) {
        // Sort by datetime desc
        collected.sort((a, b) => (b.datetime || 0) - (a.datetime || 0));
        return collected.slice(0, maxArticles);
      }
      // If none collected, fall through to general news
    }

    // General market news fallback or when no symbols provided
    const generalUrl = `${FINNHUB_BASE_URL}/news?category=general&token=${token}`;
    const general = await fetchJSON<RawNewsArticle[]>(generalUrl, 300);

    const seen = new Set<string>();
    const unique: RawNewsArticle[] = [];
    for (const art of general || []) {
      if (!validateArticle(art)) continue;
      const key = `${art.id}-${art.url}-${art.headline}`;
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(art);
      if (unique.length >= 20) break; // cap early before final slicing
    }

    const formatted = unique.slice(0, maxArticles).map((a, idx) => formatArticle(a, false, undefined, idx));
    return formatted;
  } catch (err) {
    console.error('getNews error:', err);
    throw new Error('Failed to fetch news');
  }
}

export const searchStocks = cache(
  async (query?: string): Promise<StockWithWatchlistStatus[]> => {
    const trimmed = typeof query === 'string' ? query.trim() : '';

    if (!trimmed) return POPULAR_STOCK_SUGGESTIONS;

    const normalized = normalizeStockText(trimmed);
    const canSearchRemote = hasFinnhubKey() && Boolean(getFinnhubToken());

    const [searchData, ipoData] = await Promise.all([
      canSearchRemote ? searchSymbols(trimmed) : Promise.resolve(null),
      canSearchRemote ? getIpoCalendar() : Promise.resolve(null),
    ]);

    const searchResults = (searchData?.result ?? [])
      .map(mapSearchResult)
      .filter((item): item is StockWithWatchlistStatus => item !== null);

    const ipoResults = (ipoData?.ipoCalendar ?? [])
      .filter(
        (event) =>
          normalized.includes('ipo') ||
          normalizeStockText(event.name).includes(normalized) ||
          normalizeStockText(event.symbol ?? '').includes(normalized)
      )
      .map(mapIpoEvent)
      .filter((item): item is StockWithWatchlistStatus => item !== null);

    const localResults: StockWithWatchlistStatus[] = Object.entries(
      STOCK_METADATA
    )
      .filter(
        ([symbol, meta]) =>
          normalizeStockText(symbol).includes(normalized) ||
          normalizeStockText(meta.name).includes(normalized)
      )
      .map(([symbol, meta]) => ({
        symbol,
        name: meta.name,
        exchange: meta.exchange ?? '',
        type: meta.type ?? 'Common Stock',
        isInWatchlist: false,
      }));

    const seen = new Set<string>();
    return [...searchResults, ...localResults, ...ipoResults]
      .filter((item) => {
        if (seen.has(item.symbol)) return false;
        seen.add(item.symbol);
        return true;
      })
      .slice(0, 24);
  }
);

export const getStocksByCountry = cache(
  async (countryCode?: string): Promise<BrowseByCountryData> => {
    const countries: CountryBrowseOption[] = COUNTRY_STOCK_GROUPS.map(
      ({ code, label, symbols }) => ({
        code,
        label,
        symbolCount: symbols.length,
      })
    );

    const requested =
      typeof countryCode === 'string' ? countryCode.trim().toUpperCase() : '';
    const selectedGroup =
      COUNTRY_STOCK_GROUPS.find((group) => group.code === requested) ??
      COUNTRY_STOCK_GROUPS[0];
    const selectedCountry: CountryBrowseOption = {
      code: selectedGroup.code,
      label: selectedGroup.label,
      symbolCount: selectedGroup.symbols.length,
    };

    const user = await getSessionUser();
    const watchlistSymbols = user
      ? new Set(await getWatchlistSymbolsByUser(user.id))
      : new Set<string>();

    let liveStocks: BrowseStockInfo[] = [];
    try {
      liveStocks = await getBrowseStockInfo(selectedGroup.code);
    } catch (err) {
      console.error('Error loading live browse data:', err);
    }

    const sourceStocks: BrowseStockInfo[] = liveStocks.length
      ? liveStocks
      : selectedGroup.symbols.map((symbol) => {
          const meta = STOCK_METADATA[symbol];

          return {
            symbol,
            name: meta?.name ?? symbol,
            exchange: meta?.exchange,
            industry: meta?.industry,
          };
        });

    const stocks: BrowseStock[] = sourceStocks.map((stock) => ({
      symbol: stock.symbol,
      name: stock.name,
      exchange: stock.exchange ?? '',
      type: 'Common Stock',
      isInWatchlist: watchlistSymbols.has(stock.symbol),
      countryCode: selectedGroup.code,
      countryName: selectedGroup.label,
      industry: stock.industry,
      marketCap: stock.marketCap,
    }));

    return { countries, selectedCountry, stocks };
  }
);

