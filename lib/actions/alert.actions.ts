"use server";

import { revalidatePath } from "next/cache";
import {
  createPriceAlertForUser,
  deletePriceAlertForUser,
  getUserPriceAlerts,
} from "@/lib/alerts.server";
import { getSessionUser } from "@/lib/session";

export async function createPriceAlert(
  input: PriceAlertInput
): Promise<{ success: true; id: string } | { success: false; error: string }> {
  const user = await getSessionUser();
  if (!user || user.isGuest) {
    return { success: false, error: "Sign in to create price alerts." };
  }

  const symbol = input.symbol.trim().toUpperCase();
  const direction = input.direction;
  const threshold = Number(input.threshold);
  const name = input.name.trim().slice(0, 80);
  const company = input.company.trim().slice(0, 120) || symbol;

  if (!/^[A-Z0-9][A-Z0-9.\-:^]{0,14}$/.test(symbol)) {
    return { success: false, error: "Enter a valid ticker symbol." };
  }
  if (direction !== "upper" && direction !== "lower") {
    return { success: false, error: "Choose an upper or lower alert." };
  }
  if (!Number.isFinite(threshold) || threshold <= 0) {
    return { success: false, error: "Enter a price greater than zero." };
  }

  try {
    const result = await createPriceAlertForUser(user.id, user.email, {
      symbol,
      company,
      name: name || `${direction === "upper" ? "Above" : "Below"} $${threshold.toFixed(2)}`,
      direction,
      threshold,
    });
    revalidatePath("/alerts");
    revalidatePath(`/stocks/${symbol}`);
    return { success: true, id: result.id };
  } catch (error) {
    console.error("createPriceAlert error:", error);
    return { success: false, error: "Could not create the alert. Try again." };
  }
}

export async function getPriceAlerts(): Promise<PriceAlertView[]> {
  const user = await getSessionUser();
  if (!user || user.isGuest) return [];
  return getUserPriceAlerts(user.id);
}

export async function deletePriceAlert(
  id: string
): Promise<{ success: boolean; error?: string }> {
  const user = await getSessionUser();
  if (!user || user.isGuest) return { success: false, error: "Please sign in." };

  try {
    const deleted = await deletePriceAlertForUser(user.id, id);
    if (!deleted) return { success: false, error: "Alert not found." };
    revalidatePath("/alerts");
    return { success: true };
  } catch (error) {
    console.error("deletePriceAlert error:", error);
    return { success: false, error: "Could not delete the alert." };
  }
}
