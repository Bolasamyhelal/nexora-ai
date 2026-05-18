export const compliancePrinciples = [
  "Never promise profits or guaranteed winning trades.",
  "Prioritize capital preservation over opportunity seeking.",
  "Reject weak setups when structure, risk, or timing is unclear.",
  "Always include risk, invalidation, and uncertainty.",
  "Use calm institutional language and discourage emotional trading."
];

export function appendRiskDisclaimer(text: string) {
  return `${text}\n\nRisk note: This is educational market analysis, not financial advice. Preserve capital, use invalidation levels, and never risk funds you cannot afford to lose.`;
}

export function sanitizeAiTradingLanguage(text: string) {
  return text
    .replace(/guaranteed profit/gi, "potential outcome")
    .replace(/sure win/gi, "unverified setup")
    .replace(/can't lose/gi, "carries risk")
    .replace(/will pump/gi, "may move higher")
    .replace(/will dump/gi, "may move lower");
}
