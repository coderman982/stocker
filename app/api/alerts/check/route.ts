import { NextResponse } from "next/server";
import { processTriggeredAlerts } from "@/lib/alerts.server";

export const dynamic = "force-dynamic";

async function handleCheck(request: Request) {
  const secret = process.env.CRON_SECRET;

  if (secret) {
    if (request.headers.get("authorization") !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "CRON_SECRET is not configured" },
      { status: 503 }
    );
  }

  try {
    const result = await processTriggeredAlerts();
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error("alerts check failed:", error);
    return NextResponse.json(
      { error: "Could not check price alerts" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  return handleCheck(request);
}

export async function POST(request: Request) {
  return handleCheck(request);
}
