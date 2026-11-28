"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { ArrowUpRight, Loader2, Search, SearchX, TrendingUp } from "lucide-react";
import { searchStocks } from "@/lib/actions/finnhub.actions";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchCommand({
  renderAs = "button",
  label = "Add stock",
  initialStocks = [],
}: SearchCommandProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [stocks, setStocks] = useState<StockWithWatchlistStatus[]>(initialStocks);
  const requestIdRef = useRef(0);

  const isSearchMode = !!searchTerm.trim();
  const displayStocks = isSearchMode ? stocks : stocks?.slice(0, 8);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = async () => {
    if (!isSearchMode) {
      setStocks(initialStocks);
      return;
    }

    const requestId = ++requestIdRef.current;
    setLoading(true);
    try {
      const results = await searchStocks(searchTerm.trim());
      if (requestId === requestIdRef.current) setStocks(results);
    } catch {
      if (requestId === requestIdRef.current) setStocks([]);
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  };

  const debouncedSearch = useDebounce(handleSearch, 300);

  useEffect(() => {
    debouncedSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const handleSelectStock = (stock: StockWithWatchlistStatus) => {
    requestIdRef.current += 1;
    setOpen(false);
    setSearchTerm("");
    setStocks(initialStocks);
    setLoading(false);
    router.push(`/stocks/${encodeURIComponent(stock.symbol)}`);
  };

  const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) {
      requestIdRef.current += 1;
      setSearchTerm("");
      setStocks(initialStocks);
      setLoading(false);
    }
  };

  return (
    <>
      {renderAs === "text" ? (
        <span onClick={() => setOpen(true)} className="search-text">
          {label}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="search-btn"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{label}</span>
          <span className="search-kbd ml-1 hidden lg:inline-flex items-center gap-0.5">
            <span className="text-[9px]">⌘</span>K
          </span>
        </button>
      )}

      <CommandDialog
        open={open}
        onOpenChange={handleOpenChange}
        className="search-dialog"
        title="Search stocks"
        description="Search any company, ticker or IPO"
      >
        <div className="search-field">
          <CommandInput
            value={searchTerm}
            onValueChange={setSearchTerm}
            placeholder="Search companies, tickers or IPOs..."
            className="search-input"
          />
          {loading && <Loader2 className="search-loader" />}
        </div>

        <CommandList className="search-list">
          {loading ? (
            <CommandEmpty className="search-list-empty">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-yellow-500" />
                Searching markets...
              </span>
            </CommandEmpty>
          ) : displayStocks?.length === 0 ? (
            <div className="search-list-indicator">
              <SearchX className="mx-auto mb-2 h-6 w-6 text-gray-600" />
              {isSearchMode
                ? `No matches for "${searchTerm}". Try a ticker, company name or IPO.`
                : "No stocks available right now"}
            </div>
          ) : (
            <div className="pb-2">
              <div className="search-count">
                {isSearchMode ? "Search results" : "Popular stocks"}
                <span className="ml-2 rounded-full bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-gray-500">
                  {displayStocks?.length || 0}
                </span>
              </div>
              <div>
                {displayStocks?.map((stock) => (
                  <CommandItem
                    key={stock.symbol}
                    value={`${stock.symbol} ${stock.name}`}
                    onSelect={() => handleSelectStock(stock)}
                    className="search-item"
                  >
                    <div className="search-item-link group">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-[11px] font-bold text-yellow-500">
                        {stock.symbol.slice(0, 2)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="search-item-name truncate">{stock.name}</div>
                        <div className="truncate text-xs text-gray-500">
                          {stock.symbol}
                          {stock.exchange ? ` · ${stock.exchange}` : ""} ·{" "}
                          {stock.ipoDate ? `IPO ${stock.ipoDate}` : stock.type}
                          {stock.ipoStatus ? ` · ${stock.ipoStatus}` : ""}
                        </div>
                      </div>
                      <TrendingUp className="h-4 w-4 text-gray-600 transition-colors group-hover:text-yellow-500" />
                      <ArrowUpRight className="h-4 w-4 text-gray-700 transition-colors group-hover:text-gray-300" />
                    </div>
                  </CommandItem>
                ))}
              </div>
            </div>
          )}
        </CommandList>

        <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-2.5 text-[11px] text-gray-600">
          <span>Search stocks, ETFs and IPOs · Powered by Finnhub</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="search-kbd">↑</span>
            <span className="search-kbd">↓</span>
            to navigate
            <span className="search-kbd">↵</span>
            to open
          </span>
        </div>
      </CommandDialog>
    </>
  );
}
