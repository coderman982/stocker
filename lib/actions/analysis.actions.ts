"use server";

import { analyzeSnapshot } from "@/lib/analysis";
import { getStockSnapshot } from "@/lib/finnhub";
import { STOCK_ANALYSIS_PROMPT } from "@/lib/inngest/prompts";

type GeminiResponse = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
  }>;
};

type AnalysisResult =
  | {
      success: true;
      narrative: string;
      source: "ai" | "rules";
      note?: string;
      generatedAt: string;
    }
  | { success: false; error: string };

export async function generateStockAnalysis(symbol: string): Promise<AnalysisResult> {
  const upper = symbol.trim().toUpperCase();

  if (!/^[A-Z0-9][A-Z0-9.\-:^]{0,14}$/.test(upper)) {
    return { success: false, error: "Enter a valid ticker symbol." };
  }

  const snapshot = await getStockSnapshot(upper);
  const analysis = analyzeSnapshot(snapshot);
  const generatedAt = new Date().toISOString();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      success: true,
      narrative: analysis.summary,
      source: "rules",
      note: "Add GEMINI_API_KEY to enable AI-written analysis.",
      generatedAt,
    };
  }

  try {
    const prompt = STOCK_ANALYSIS_PROMPT.replaceAll("{{snapshot}}", JSON.stringify(snapshot, null, 2))
      .replaceAll(
        "{{signals}}",
        JSON.stringify(
          analysis.signals.map(({ label, detail, impact, points }) => ({
            label,
            detail,
            impact,
            points,
          })),
          null,
          2
        )
      )
      .replaceAll("{{score}}", String(analysis.score))
      .replaceAll("{{recommendation}}", analysis.recommendation);

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 512 },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      }
    );

    if (!response.ok) throw new Error(`Gemini request failed (${response.status})`);

    const data = (await response.json()) as GeminiResponse;
    const narrative =
      data.candidates
        ?.flatMap((candidate) => candidate.content?.parts ?? [])
        .map((part) => part.text ?? "")
        .join("")
        .trim() ?? "";

    if (!narrative) throw new Error("Gemini returned an empty analysis");

    return { success: true, narrative, source: "ai", generatedAt };
  } catch (error) {
    console.error("generateStockAnalysis error:", error);
    return {
      success: true,
      narrative: analysis.summary,
      source: "rules",
      note: "AI analysis is temporarily unavailable, so the rules-based summary is shown.",
      generatedAt,
    };
  }
}
