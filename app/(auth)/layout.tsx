import Logo from "@/components/Logo";
import { getSessionUser } from "@/lib/session";
import { redirect } from "next/navigation";
import {
  BellRing,
  LineChart,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";

export const dynamic = "force-dynamic";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();

  if (user && !user.isGuest) redirect("/");

  return (
    <main className="auth-layout">
      <section className="auth-left-section scrollbar-hide-default">
        <Logo className="auth-logo" />

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center pb-10">
          {children}
        </div>

        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} Stocker · Market data by Finnhub
        </p>
      </section>

      <section className="auth-right-section">
        <div className="auth-glow -top-24 right-0 h-72 w-72 bg-yellow-500/10" />
        <div className="auth-glow bottom-10 left-10 h-64 w-64 bg-teal-400/10" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="stat-chip">
            <span className="live-dot" />
            Real-time market data
          </span>
          <span className="text-xs text-gray-500">
            Stocks · ETFs · Crypto · FX
          </span>
        </div>

        <div className="relative z-10 my-10 max-w-lg">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white xl:text-5xl">
            Clarity for every
            <br />
            market move<span className="text-yellow-500">.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-500 xl:text-base">
            Track live quotes, build watchlists and follow the news that moves
            prices — without the noise.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: LineChart, label: "Live charts" },
              { icon: Star, label: "Smart watchlists" },
              { icon: Sparkles, label: "AI insights" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-sm text-gray-300"
              >
                <Icon className="h-4 w-4 text-yellow-500" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-200">
                Everything in one dashboard
              </p>
              <p className="text-xs text-gray-500">
                Markets, watchlists, news and alerts
              </p>
            </div>
            <span className="stat-chip">
              <Wallet className="h-3 w-3" />
              Built for investors
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: LineChart, label: "Live quotes", hint: "Stocks & ETFs" },
              { icon: BellRing, label: "Alerts", hint: "Never miss a move" },
              { icon: Sparkles, label: "AI digests", hint: "Daily summaries" },
            ].map(({ icon: Icon, label, hint }) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.05] bg-gray-900/60 p-3"
              >
                <Icon className="mb-2 h-4 w-4 text-teal-400" />
                <p className="text-xs font-semibold text-gray-200">{label}</p>
                <p className="mt-0.5 text-[10px] text-gray-600">{hint}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-8">
          <div className="mb-2 flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500"
              />
            ))}
          </div>
          <blockquote className="auth-blockquote">
            “Stocker turned my watchlist into a winning list. The alerts are
            spot-on and the dashboard is a joy to use.”
          </blockquote>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-teal-400 text-xs font-bold text-gray-950">
              ER
            </span>
            <div>
              <cite className="auth-testimonial-author">Ethan R.</cite>
              <p className="text-xs text-gray-500">Retail investor</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Layout;
