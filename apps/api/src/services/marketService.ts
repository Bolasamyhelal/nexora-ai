import { analyzeMarket, marketSnapshots, type MarketSymbol } from "@nexora/shared";

export function getMarketOverview() {
  return marketSnapshots.map((snapshot) => ({ snapshot, analysis: analyzeMarket(snapshot) }));
}

export function getSnapshot(symbol: MarketSymbol) {
  const fallback = marketSnapshots[0];
  if (!fallback) throw new Error("Market snapshots are not configured");
  return marketSnapshots.find((snapshot) => snapshot.symbol === symbol) ?? fallback;
}

export function getNewsSentiment() {
  return [
    { source: "Macro", headline: "FOMC risk window requires reduced exposure", impact: "high", sentiment: "neutral", score: 50 },
    { source: "Crypto", headline: "Funding remains elevated on large-cap crypto", impact: "medium", sentiment: "cautious", score: 44 },
    { source: "Metals", headline: "Gold waits for dollar confirmation before clean continuation", impact: "medium", sentiment: "mixed", score: 49 }
  ];
}

export function getWhaleTape() {
  return [
    { asset: "BTC", type: "exchange inflow", notional: 82000000, risk: "Potential sell-side pressure. Wait for confirmation." },
    { asset: "ETH", type: "cold wallet transfer", notional: 31000000, risk: "Lower immediate exchange risk, monitor follow-through." }
  ];
}
