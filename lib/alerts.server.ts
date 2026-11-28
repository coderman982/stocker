import mongoose from "mongoose";
import { connectToDatabase } from "@/database/mongoose";
import {
  PriceAlert,
  type AlertDirection,
} from "@/database/models/alert.model";
import { getQuote } from "@/lib/finnhub";
import { sendPriceAlertEmail } from "@/lib/nodemailer";

type AlertDocument = {
  _id: mongoose.Types.ObjectId;
  userId: string;
  email: string;
  symbol: string;
  company: string;
  name: string;
  direction: AlertDirection;
  threshold: number;
};

export async function getUserPriceAlerts(userId: string): Promise<PriceAlertView[]> {
  if (!userId) return [];

  try {
    await connectToDatabase();
    const alerts = await PriceAlert.find({ userId, active: true })
      .sort({ createdAt: -1 })
      .lean();

    return alerts.map((alert) => ({
      id: String(alert._id),
      symbol: alert.symbol,
      company: alert.company,
      name: alert.name,
      direction: alert.direction,
      threshold: alert.threshold,
      createdAt: alert.createdAt?.toISOString?.() ?? "",
      triggeredAt: alert.triggeredAt?.toISOString?.() ?? null,
      active: alert.active,
    }));
  } catch (error) {
    console.error("getUserPriceAlerts error:", error);
    return [];
  }
}

export async function createPriceAlertForUser(
  userId: string,
  email: string,
  input: PriceAlertInput
): Promise<{ id: string }> {
  await connectToDatabase();
  const alert = await PriceAlert.create({
    userId,
    email,
    symbol: input.symbol,
    company: input.company || input.symbol,
    name: input.name || `${input.direction === "upper" ? "Above" : "Below"} $${input.threshold.toFixed(2)}`,
    direction: input.direction,
    threshold: input.threshold,
    active: true,
  });

  return { id: String(alert._id) };
}

export async function deletePriceAlertForUser(
  userId: string,
  id: string
): Promise<boolean> {
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  await connectToDatabase();
  const result = await PriceAlert.deleteOne({ _id: id, userId });
  return result.deletedCount > 0;
}

export async function processTriggeredAlerts(): Promise<{
  checked: number;
  triggered: number;
  failed: number;
}> {
  await connectToDatabase();

  const alerts = (await PriceAlert.find({ active: true }).lean()) as unknown as AlertDocument[];
  if (alerts.length === 0) return { checked: 0, triggered: 0, failed: 0 };

  const symbols = Array.from(new Set(alerts.map((alert) => alert.symbol)));
  const prices = new Map<string, number>();

  await Promise.all(
    symbols.map(async (symbol) => {
      try {
        const quote = await getQuote(symbol);
        if (quote?.c && quote.c > 0) prices.set(symbol, quote.c);
      } catch (error) {
        console.error(`price alert quote error for ${symbol}:`, error);
      }
    })
  );

  let triggered = 0;
  let failed = 0;

  for (const alert of alerts) {
    const price = prices.get(alert.symbol);
    if (!price) continue;

    const crossed =
      alert.direction === "upper"
        ? price >= alert.threshold
        : price <= alert.threshold;
    if (!crossed) continue;

    try {
      await sendPriceAlertEmail({
        email: alert.email,
        symbol: alert.symbol,
        company: alert.company,
        name: alert.name,
        direction: alert.direction,
        threshold: alert.threshold,
        price,
      });
      await PriceAlert.updateOne(
        { _id: alert._id },
        { $set: { active: false, triggeredAt: new Date() } }
      );
      triggered += 1;
    } catch (error) {
      console.error("price alert delivery error:", alert.symbol, error);
      failed += 1;
    }
  }

  return { checked: alerts.length, triggered, failed };
}
