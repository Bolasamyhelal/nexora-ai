import type { RiskInput, RiskResult } from "./types";

const MAX_RISK_PERCENT = 2;
const MAX_DAILY_LOSS_PERCENT = 5;
const HIGH_LEVERAGE = 10;

export function calculateRisk(input: RiskInput): RiskResult {
  const warnings: string[] = [];
  const riskPercent = Math.max(0, input.riskPercent);
  const stopDistance = Math.abs(input.entry - input.stopLoss);
  const riskAmount = input.accountBalance * (riskPercent / 100);
  const positionSizeUnits = stopDistance > 0 ? riskAmount / stopDistance : 0;
  const notionalValue = positionSizeUnits * input.entry;
  const leverage = input.leverage ?? notionalValue / Math.max(input.accountBalance, 1);
  const dailyLossUsedPercent = input.dailyLossUsedPercent ?? 0;

  if (stopDistance <= 0) warnings.push("Invalid stop distance. A trade must have a defined invalidation level.");
  if (riskPercent > MAX_RISK_PERCENT) warnings.push("Risk exceeds the 2% maximum institutional safety threshold.");
  if (leverage > HIGH_LEVERAGE) warnings.push("Leverage is elevated. Reduce notional exposure before considering execution.");
  if (dailyLossUsedPercent + riskPercent > MAX_DAILY_LOSS_PERCENT) warnings.push("Daily loss limit would be pressured by this trade.");

  return {
    riskAmount,
    stopDistance,
    positionSizeUnits,
    notionalValue,
    leverageWarning: leverage > HIGH_LEVERAGE,
    dailyLossWarning: dailyLossUsedPercent + riskPercent > MAX_DAILY_LOSS_PERCENT,
    allowed: warnings.length === 0,
    warnings
  };
}

export function riskReward(entry: number, stopLoss: number, takeProfit: number) {
  const risk = Math.abs(entry - stopLoss);
  const reward = Math.abs(takeProfit - entry);
  return risk > 0 ? Number((reward / risk).toFixed(2)) : 0;
}
