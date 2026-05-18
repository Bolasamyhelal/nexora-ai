import type { ChallengeState } from "./types";

export function createChallenge(startingBalance: number): ChallengeState {
  const normalized = Math.min(500, Math.max(50, startingBalance));
  return {
    id: crypto.randomUUID(),
    startingBalance: normalized,
    currentBalance: normalized,
    targetBalance: Number((normalized * 1.1).toFixed(2)),
    dailyLossLimitPercent: 5,
    maxDrawdownPercent: 10,
    consistencyScore: 100,
    emotionalRisk: "stable",
    status: "active"
  };
}

export function evaluateChallenge(state: ChallengeState): ChallengeState {
  const drawdown = ((state.startingBalance - state.currentBalance) / state.startingBalance) * 100;
  const status = state.currentBalance >= state.targetBalance ? "passed" : drawdown >= state.maxDrawdownPercent ? "failed" : "active";
  return {
    ...state,
    status,
    emotionalRisk: drawdown > 6 ? "critical" : drawdown > 3 ? "elevated" : "stable"
  };
}
