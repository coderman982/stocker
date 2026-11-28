"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { ChevronDown, Compass, LayoutDashboard, LogOut, Star } from "lucide-react";
import Link from "next/link";
import NavItems from "@/components/NavItems";
import { signOut } from "@/lib/actions/auth.actions";
import { toast } from "sonner";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const UserDropdown = ({
  user,
  initialStocks,
}: {
  user: User;
  initialStocks: StockWithWatchlistStatus[];
}) => {
  const router = useRouter();

  const handleSignOut = async () => {
    const result = await signOut();
    if (result.success) {
      router.push("/sign-in");
      router.refresh();
    } else {
      toast.error(result.error ?? "Unable to sign out");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex cursor-pointer items-center gap-2.5 rounded-full border border-transparent p-1 pr-2 transition-colors hover:border-white/[0.08] hover:bg-white/[0.03]">
          <Avatar className="h-8 w-8 border border-white/10">
            <AvatarFallback className="bg-gradient-to-br from-yellow-400 to-teal-400 text-xs font-bold text-gray-950">
              {getInitials(user.name) || "S"}
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col items-start md:flex">
            <span className="max-w-[120px] truncate text-sm font-medium text-gray-200">
              {user.isGuest ? "Guest access" : user.name}
            </span>
            <span className="max-w-[120px] truncate text-[11px] text-gray-500">
              {user.isGuest ? "Guest watchlist enabled" : user.email}
            </span>
          </div>
          <ChevronDown className="hidden h-3.5 w-3.5 text-gray-500 md:block" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64 rounded-2xl border-white/[0.08] bg-gray-800/95 p-2 text-gray-300 backdrop-blur-xl"
      >
        <DropdownMenuLabel className="p-2">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-white/10">
              <AvatarFallback className="bg-gradient-to-br from-yellow-400 to-teal-400 text-sm font-bold text-gray-950">
                {getInitials(user.name) || "S"}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium text-gray-100">
                {user.isGuest ? "Guest access" : user.name}
              </span>
              <span className="truncate text-xs text-gray-500">
                {user.isGuest ? "Browsing without an account" : user.email}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-white/[0.06]" />

        <DropdownMenuItem asChild className="cursor-pointer rounded-lg focus:bg-white/[0.06] focus:text-white">
          <Link href="/" className="flex items-center gap-2.5 py-2">
            <LayoutDashboard className="h-4 w-4 text-gray-500" />
            Dashboard
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild className="cursor-pointer rounded-lg focus:bg-white/[0.06] focus:text-white">
          <Link href="/browse" className="flex items-center gap-2.5 py-2">
            <Compass className="h-4 w-4 text-gray-500" />
            Browse by country
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild className="cursor-pointer rounded-lg focus:bg-white/[0.06] focus:text-white">
          <Link href="/watchlist" className="flex items-center gap-2.5 py-2">
            <Star className="h-4 w-4 text-gray-500" />
            Watchlist
          </Link>
        </DropdownMenuItem>

        <div className="my-1.5 h-px bg-white/[0.06] md:hidden" />
        <nav className="px-1 pb-1 md:hidden">
          <NavItems initialStocks={initialStocks} mobile />
        </nav>

        <DropdownMenuSeparator className="bg-white/[0.06]" />

        <DropdownMenuItem
          onClick={handleSignOut}
          className="cursor-pointer rounded-lg py-2 font-medium text-red-400 focus:bg-red-500/10 focus:text-red-300"
        >
          <LogOut className="h-4 w-4" />
          {user.isGuest ? "Exit guest mode" : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
