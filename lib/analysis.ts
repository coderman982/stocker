import type { StockSnapshot } from "@/lib/finnhub";

export type SignalImpact = "positive" | "negative" | "neutral";

export type AnalysisSignal = {
  label: string;
  detail: string;
  impact: SignalImpact;
  points: number;
};

export type Recommendation =
  | "Strong Buy"
  | "Buy"
  | "Hold"
  | "Sell"
  | "Strong Sell";

export type StockAnalysis = {
  symbol: string;
  score: number;
  recommendation: Recommendation;
  confidence: "Low" | "Medium" | "High";
  signals: AnalysisSignal[];
  summary: string;
  dataPoints: number;
  hasLiveData: boolean;
};

const clamp = (value: number, min = 0, max = 100) =>
  Math.max(min, Math.min(max, Math.round(value)));

function recommendationForScore(score: number, hasLiveData: boolean): Recommendation {
  if (!hasLiveData) return "Hold";
  if (score >= 78) return "Strong Buy";
  if (score >= 64) return "Buy";
  if (score >= 40) return "Hold";
  if (score >= 26) return "Sell";
  return "Strong Sell";
}

export function analyzeSnapshot(snapshot: StockSnapshot): StockAnalysis {
  const signals: AnalysisSignal[] = [];
  let score = 50;

  const add = (
    label: string,
    detail: string,
    impact: SignalImpact,
    points: number
  ) => {
    if (points === 0) return;
    signals.push({ label, detail, impact, points });
    score += points;
  };

  if (snapshot.hasLiveData && snapshot.price) {
    add(
      "Live quote available",
      "Analysis uses a current price from the data provider.",
      "positive",
      4
    );
  } else {
    add(
      "No live quote",
      "Company fundamentals are available, but a current price is not. Signals are limited.",
      "negative",
      -12
    );
  }

  const change = snapshot.changePercent;
  if (change !== undefined && Number.isFinite(change)) {
    if (change >= 3) {
      add("Strong momentum", `Up ${change.toFixed(2)}% today.`, "positive", 8);
    } else if (change >= 1) {
      add("Positive momentum", `Up ${change.toFixed(2)}% today.`, "positive", 4);
    } else if (change <= -3) {
      add("Sharp decline", `Down ${Math.abs(change).toFixed(2)}% today.`, "negative", -8);
    } else if (change <= -1) {
      add("Weak session", `Down ${Math.abs(change).toFixed(2)}% today.`, "negative", -4);
    }
  }

  const { high52, low52, price } = snapshot;
  if (high52 && low52 && high52 > low52 && price) {
    const position = ((price - low52) / (high52 - low52)) * 100;
    if (position >= 85) {
      add(
        "Near 52-week high",
        `Trading ${position.toFixed(0)}% of the way between its 52-week low and high. Momentum is strong, but the valuation may be extended.`,
        "neutral",
        -2
      );
      add("Uptrend confirmed", "Price is in the top 15% of its yearly range.", "positive", 5);
    } else if (position <= 25) {
      add(
        "Near 52-week low",
        `Trading ${position.toFixed(0)}% of the way between its 52-week low and high. Could be a value opportunity or a continuing downtrend.`,
        "neutral",
        2
      );
      add("Downtrend warning", "Price is in the bottom 25% of its yearly range.", "negative", -4);
    } else {
      add(
        "Middle of yearly range",
        `Trading ${position.toFixed(0)}% of the way between its 52-week low and high.`,
        "neutral",
        1
      );
    }
  }

  const pe = snapshot.peRatio;
  if (pe !== undefined && Number.isFinite(pe) && pe > 0) {
    if (pe < 15) {
      add("Attractive P/E", `P/E of ${pe.toFixed(1)} is below 15.`, "positive", 5);
    } else if (pe < 30) {
      add("Reasonable P/E", `P/E of ${pe.toFixed(1)} is in a normal range.`, "positive", 2);
    } else if (pe > 50) {
      add("High P/E", `P/E of ${pe.toFixed(1)} suggests a rich valuation.`, "negative", -6);
    }
  }

  const eps = snapshot.eps;
  if (eps !== undefined && Number.isFinite(eps)) {
    if (eps > 0) {
      add("Profitable", `Trailing EPS of ${eps.toFixed(2)} is positive.`, "positive", 5);
    } else if (eps < 0) {
      add("Unprofitable", `Trailing EPS of ${eps.toFixed(2)} is negative.`, "negative", -6);
    }
  }

  const beta = snapshot.beta;
  if (beta !== undefined && Number.isFinite(beta)) {
    if (beta < 0.8) {
      add("Lower volatility", `Beta of ${beta.toFixed(2)} is below the market.`, "positive", 2);
    } else if (beta > 1.5) {
      add("Higher volatility", `Beta of ${beta.toFixed(2)} means larger price swings.`, "negative", -3);
    }
  }

  const dividend = snapshot.dividendYield;
  if (dividend !== undefined && Number.isFinite(dividend)) {
    if (dividend >= 2 && dividend <= 6) {
      add("Solid dividend", `Indicated yield of ${dividend.toFixed(2)}%.`, "positive", 4);
    } else if (dividend > 6) {
      add("Very high yield", `Yield of ${dividend.toFixed(2)}% may signal dividend risk.`, "negative", -2);
    }
  }

  const marketCap = snapshot.marketCap;
  if (marketCap !== undefined && Number.isFinite(marketCap)) {
    if (marketCap >= 10_000_000_000) {
      add("Large cap", "Large companies usually have deeper liquidity.", "positive", 2);
    } else if (marketCap > 0 && marketCap < 1_000_000_000) {
      add("Small cap", "Smaller companies carry higher business risk.", "negative", -3);
    }
  }

  const finalScore = clamp(score);
  const dataPoints = [
    snapshot.price,
    change,
    pe,
    eps,
    beta,
    dividend,
    marketCap,
    snapshot.industry,
  ].filter((value) => value !== undefined && value !== null).length;

  const topPositive = [...signals]
    .filter((signal) => signal.impact === "positive")
    .sort((a, b) => b.points - a.points)[0];
  const topNegative = [...signals]
    .filter((signal) => signal.impact === "negative")
    .sort((a, b) => a.points - b.points)[0];

  const summaryParts = [
    `${snapshot.symbol} scores ${finalScore}/100, which maps to ${recommendationForScore(finalScore, snapshot.hasLiveData).toLowerCase()}.`,
    topPositive ? `Strongest positive factor: ${topPositive.label.toLowerCase()}.` : "No strong positive factors stood out.",
    topNegative ? `Main risk: ${topNegative.label.toLowerCase()}.` : "No major red flags stood out in the available data.",
  ];

  return {
    symbol: snapshot.symbol,
    score: finalScore,
    recommendation: recommendationForScore(finalScore, snapshot.hasLiveData),
    confidence: dataPoints >= 6 ? "High" : dataPoints >= 3 ? "Medium" : "Low",
    signals,
    summary: summaryParts.join(" "),
    dataPoints,
    hasLiveData: snapshot.hasLiveData,
  };
}
