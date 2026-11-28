import Header from "@/components/Header";
import { getSessionUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();

  if (!user) redirect("/sign-in");

  return (
    <div className="app-shell min-h-screen">
      <Header user={user} />

      <main className="container py-6 md:py-10">{children}</main>

      <footer className="container pb-10">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>
            <span className="font-semibold text-gray-400">Stocker</span> — track
            markets with clarity.
          </p>
          <p className="text-gray-600">
            Market data by Finnhub · Charts by TradingView · Not financial advice
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
