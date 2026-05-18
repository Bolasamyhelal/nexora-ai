import Anthropic from "@anthropic-ai/sdk";
import { appendRiskDisclaimer, buildAssistantMessages, buildMarketAnalysisPrompt, sanitizeAiTradingLanguage, type MarketAnalysis } from "@nexora/shared";
import { config } from "../config";

const anthropic = config.anthropicApiKey ? new Anthropic({ apiKey: config.anthropicApiKey }) : null;

export async function generateAiMarketBrief(analysis: MarketAnalysis) {
  if (!anthropic) {
    return appendRiskDisclaimer(`${analysis.summary} ${analysis.institutionalPerspective}`);
  }

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-latest",
    max_tokens: 700,
    temperature: 0.2,
    messages: [{ role: "user", content: buildMarketAnalysisPrompt(analysis) }]
  });

  const text = response.content.map((block) => (block.type === "text" ? block.text : "")).join("\n");
  return appendRiskDisclaimer(sanitizeAiTradingLanguage(text));
}

export async function answerAssistant(userMessage: string) {
  if (!anthropic) {
    return appendRiskDisclaimer("Desk view: slow down, define invalidation first, size risk conservatively, and only act when structure confirms the thesis.");
  }

  const messages = buildAssistantMessages(userMessage);
  const system = messages[0];
  const user = messages[1];
  if (!system || !user) throw new Error("Assistant prompt construction failed");
  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-latest",
    max_tokens: 800,
    temperature: 0.25,
    system: system.content,
    messages: [{ role: "user", content: user.content }]
  });
  const text = response.content.map((block) => (block.type === "text" ? block.text : "")).join("\n");
  return appendRiskDisclaimer(sanitizeAiTradingLanguage(text));
}
