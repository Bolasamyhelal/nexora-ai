import { calculateRisk, riskReward } from "./risk";
import type { TradeSetup, TradeSetupRequest } from "./types";

const MIN_CONFIDENCE = 62;
const MIN_RR = 2;

export function generateTradeSetup(request: TradeSetupRequest): TradeSetup {
  const primaryTarget = request.takeProfits[0] ?? request.entry;
  const rr = riskReward(request.entry, request.stopLoss, primaryTarget);
  const risk = calculateRisk({
    accountBalance: request.accountBalance,
    riskPercent: request.riskPercent,
    entry: request.entry,
    stopLoss: request.stopLoss
  });

  const direction = request.bias === "bullish" ? "long" : request.bias === "bearish" ? "short" : "none";
  const rejectionReasons = [
    request.bias === "neutral" || request.bias === "no-trade" ? "Directional bias is not strong enough for institutional execution." : "",
    request.confidence < MIN_CONFIDENCE ? "Confidence is below the minimum threshold." : "",
    rr < MIN_RR ? "Risk-reward is below 1:2, so the setup is rejected." : "",
    !risk.allowed ? risk.warnings.join(" ") : ""
  ].filter(Boolean);

  return {
    accepted: rejectionReasons.length === 0,
    symbol: request.symbol,
    direction,
    entryZone: `${request.entry * 0.999}-${request.entry * 1.001}`,
    stopLoss: request.stopLoss,
    takeProfits: request.takeProfits,
    invalidationLevel: request.stopLoss,
    confidence: request.confidence,
    riskReward: rr,
    riskPercent: request.riskPercent,
    positionSizeUnits: Number(risk.positionSizeUnits.toFixed(6)),
    reasoning: rejectionReasons.length
      ? ["No-trade decision protects capital.", ...rejectionReasons]
      : ["Bias, risk-reward, and invalidation are aligned.", "Execute only after confirmation, not anticipation.", "If price invalidates structure, stand down immediately."],
    rejectionReason: rejectionReasons[0]
  };
}
