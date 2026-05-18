import type { Bias, MarketAnalysis, MarketSnapshot } from "./types";

export function analyzeMarket(snapshot: MarketSnapshot): MarketAnalysis {
  const highRisk = snapshot.macroRisk === "high" || snapshot.volatility > 75;
  const bias: Bias = highRisk
    ? "no-trade"
    : snapshot.change24h > 0.6 && snapshot.sentimentScore > 55
      ? "bullish"
      : snapshot.change24h < -0.6 && snapshot.sentimentScore < 45
        ? "bearish"
        : "neutral";

  const confidence = bias === "no-trade" ? 42 : Math.min(88, Math.max(35, Math.round((snapshot.volumeScore + Math.abs(snapshot.change24h) * 8 + snapshot.sentimentScore) / 2)));
  const pivot = snapshot.price;
  const range = Math.max(pivot * (snapshot.volatility / 1000), pivot * 0.002);

  return {
    symbol: snapshot.symbol,
    bias,
    confidence,
    trend: bias === "bullish" ? "Higher-timeframe pressure is constructive" : bias === "bearish" ? "Sellers control the current impulse" : "Market is balanced or event-risk dominated",
    multiTimeframe: ["Daily context defines directional filter", "4H structure controls setup quality", "15M confirms liquidity sweep or continuation"],
    support: [Number((pivot - range).toFixed(2)), Number((pivot - range * 2).toFixed(2))],
    resistance: [Number((pivot + range).toFixed(2)), Number((pivot + range * 2).toFixed(2))],
    liquidityZones: ["Prior session high/low", "Round-number liquidity", "Equal highs/lows near intraday extremes"],
    fairValueGaps: ["Monitor displacement candles after sweep", "Only use FVGs aligned with higher-timeframe bias"],
    orderBlocks: ["Last opposing candle before displacement", "Mitigation valid only with clean invalidation"],
    structure: {
      breakOfStructure: Math.abs(snapshot.change24h) > 1.2,
      changeOfCharacter: snapshot.sentimentScore < 35 || snapshot.sentimentScore > 65
    },
    institutionalPerspective: highRisk
      ? "Event risk or volatility is elevated. The desk should reduce size and wait for cleaner post-news structure."
      : "The desk should wait for liquidity to be taken before committing risk. Confirmation matters more than prediction.",
    riskNotes: highRisk
      ? ["No-trade bias until volatility normalizes", "Avoid revenge entries around news impulses"]
      : ["Risk must remain below 2%", "Reject entries without invalidation and minimum 1:2 RR"],
    summary: `${snapshot.symbol} is classified as ${bias} with ${confidence}% confidence. Capital preservation remains the first filter.`
  };
}
