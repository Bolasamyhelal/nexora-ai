export type AssetClass = "crypto" | "forex" | "metals" | "indices" | "macro";

export type Bias = "bullish" | "bearish" | "neutral" | "no-trade";

export type MarketSymbol =
  | "BTCUSDT"
  | "ETHUSDT"
  | "XAUUSD"
  | "EURUSD"
  | "GBPUSD"
  | "USDJPY"
  | "DXY"
  | "SPX"
  | "NAS100";

export interface MarketSnapshot {
  symbol: MarketSymbol;
  assetClass: AssetClass;
  price: number;
  change24h: number;
  volatility: number;
  volumeScore: number;
  sentimentScore: number;
  macroRisk: "low" | "medium" | "high";
  updatedAt: string;
}

export interface MarketAnalysis {
  symbol: MarketSymbol;
  bias: Bias;
  confidence: number;
  trend: string;
  multiTimeframe: string[];
  support: number[];
  resistance: number[];
  liquidityZones: string[];
  fairValueGaps: string[];
  orderBlocks: string[];
  structure: {
    breakOfStructure: boolean;
    changeOfCharacter: boolean;
  };
  institutionalPerspective: string;
  riskNotes: string[];
  summary: string;
}

export interface TradeSetupRequest {
  symbol: MarketSymbol;
  accountBalance: number;
  riskPercent: number;
  entry: number;
  stopLoss: number;
  takeProfits: number[];
  bias: Bias;
  confidence: number;
}

export interface TradeSetup {
  accepted: boolean;
  symbol: MarketSymbol;
  direction: "long" | "short" | "none";
  entryZone: string;
  stopLoss: number;
  takeProfits: number[];
  invalidationLevel: number;
  confidence: number;
  riskReward: number;
  riskPercent: number;
  positionSizeUnits: number;
  reasoning: string[];
  rejectionReason?: string;
}

export interface RiskInput {
  accountBalance: number;
  riskPercent: number;
  entry: number;
  stopLoss: number;
  leverage?: number;
  dailyLossUsedPercent?: number;
}

export interface RiskResult {
  riskAmount: number;
  stopDistance: number;
  positionSizeUnits: number;
  notionalValue: number;
  leverageWarning: boolean;
  dailyLossWarning: boolean;
  allowed: boolean;
  warnings: string[];
}

export interface ChallengeState {
  id: string;
  startingBalance: number;
  currentBalance: number;
  targetBalance: number;
  dailyLossLimitPercent: number;
  maxDrawdownPercent: number;
  consistencyScore: number;
  emotionalRisk: "stable" | "elevated" | "critical";
  status: "active" | "passed" | "failed";
}

export interface AssistantMessage {
  role: "system" | "user" | "assistant";
  content: string;
}
