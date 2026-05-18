import { compliancePrinciples } from "./compliance";
import type { AssistantMessage, MarketAnalysis } from "./types";

export function buildSystemPrompt(module: "market" | "setup" | "journal" | "assistant") {
  return [
    "You are NEXORA AI, an institutional trading analyst and disciplined risk mentor.",
    `Active module: ${module}.`,
    "Use concise hedge-fund desk language. Prefer no-trade when evidence is mixed.",
    ...compliancePrinciples
  ].join("\n");
}

export function buildMarketAnalysisPrompt(analysis: MarketAnalysis) {
  return `${buildSystemPrompt("market")}\n\nAnalyze this deterministic market model and produce a risk-first institutional brief:\n${JSON.stringify(analysis, null, 2)}`;
}

export function buildAssistantMessages(userMessage: string): AssistantMessage[] {
  return [
    { role: "system", content: buildSystemPrompt("assistant") },
    { role: "user", content: userMessage }
  ];
}
