"use client";

import { NAV_ITEMS } from "@/lib/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NavItems = ({
  initialStocks,
  mobile = false,
  isGuest = false,
}: {
  initialStocks: StockWithWatchlistStatus[];
  mobile?: boolean;
  isGuest?: boolean;
}) => {
  const pathname = usePathname();
  const items = isGuest
    ? NAV_ITEMS.filter(({ href }) => href !== "/watchlist")
    : NAV_ITEMS;

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <ul
      className={cn(
        "flex items-center gap-1",
        mobile && "flex-col items-stretch gap-1",
        !mobile && "rounded-full border border-white/[0.06] bg-white/[0.02] p-1"
      )}
      data-stocks={initialStocks.length}
    >
      {items.map(({ href, label }) => (
        <li key={href} className={mobile ? "w-full" : undefined}>
          <Link
            href={href}
            className={cn(
              "nav-pill block",
              isActive(href) && "nav-pill-active",
              mobile && "rounded-lg px-3 py-2"
            )}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
