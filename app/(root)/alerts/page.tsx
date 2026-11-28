import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Bell, Info } from "lucide-react";
import AlertForm from "@/components/alerts/AlertForm";
import AlertsList from "@/components/alerts/AlertsList";
import { getPriceAlerts } from "@/lib/actions/alert.actions";
import { getSessionUser } from "@/lib/session";

export const metadata = {
  title: "Price Alerts",
  description: "Get notified when a stock crosses your target price.",
};

export default async function AlertsPage() {
  const user = await getSessionUser();
  if (!user || user.isGuest) redirect("/sign-in?reason=alerts");

  const alerts = await getPriceAlerts();

  return (
    <div className="space-y-6">
      <section className="animate-fade-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow mb-2">Notifications</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Price alerts
          </h1>
          <p className="hero-subtitle">
            Set a target price and Stocker will email you when the market crosses
            it.
          </p>
        </div>
        <span className="stat-chip">
          {alerts.length} active {alerts.length === 1 ? "alert" : "alerts"}
        </span>
      </section>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="animate-fade-up-delay-1 card p-5 md:p-6 xl:col-span-5">
          <div className="mb-5 flex items-center gap-2">
            <Bell className="h-4 w-4 text-yellow-500" />
            <h2 className="font-display text-base font-semibold text-gray-100">
              New alert
            </h2>
          </div>
          <AlertForm />
          <p className="mt-4 text-xs leading-relaxed text-gray-600">
            Alerts are checked on a schedule. Add NODEMAILER_EMAIL and
            NODEMAILER_PASSWORD to receive emails.
          </p>
        </section>

        <section className="card overflow-hidden xl:col-span-7">
          <div className="card-head">
            <div>
              <h2 className="card-title">Your alerts</h2>
              <p className="card-subtitle">
                Triggered alerts are archived and stop firing
              </p>
            </div>
            <Link
              href="/screen"
              className="inline-flex items-center gap-1 text-xs text-yellow-500 hover:text-yellow-400"
            >
              Find stocks
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <AlertsList alerts={alerts} />
        </section>
      </div>

      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-gray-600">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Price alerts are informational and are not financial advice. Quotes may
        be delayed depending on your data provider.
      </p>
    </div>
  );
}
