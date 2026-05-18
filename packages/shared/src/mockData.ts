import type { MarketSnapshot } from "./types";

export const marketSnapshots: MarketSnapshot[] = [
  { symbol: "BTCUSDT", assetClass: "crypto", price: 68420, change24h: 1.4, volatility: 64, volumeScore: 72, sentimentScore: 61, macroRisk: "medium", updatedAt: new Date().toISOString() },
  { symbol: "ETHUSDT", assetClass: "crypto", price: 3810, change24h: 0.8, volatility: 58, volumeScore: 66, sentimentScore: 57, macroRisk: "medium", updatedAt: new Date().toISOString() },
  { symbol: "XAUUSD", assetClass: "metals", price: 2368.4, change24h: -0.4, volatility: 71, volumeScore: 69, sentimentScore: 48, macroRisk: "high", updatedAt: new Date().toISOString() },
  { symbol: "EURUSD", assetClass: "forex", price: 1.087, change24h: 0.2, volatility: 32, volumeScore: 55, sentimentScore: 52, macroRisk: "low", updatedAt: new Date().toISOString() },
  { symbol: "DXY", assetClass: "macro", price: 104.2, change24h: -0.3, volatility: 40, volumeScore: 60, sentimentScore: 46, macroRisk: "medium", updatedAt: new Date().toISOString() },
  { symbol: "NAS100", assetClass: "indices", price: 18940, change24h: 0.9, volatility: 62, volumeScore: 64, sentimentScore: 59, macroRisk: "medium", updatedAt: new Date().toISOString() }
];
