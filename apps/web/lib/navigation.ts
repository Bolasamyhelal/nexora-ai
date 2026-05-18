import { Activity, BarChart3, Bitcoin, Bot, CalendarDays, Crown, Flame, Gauge, Gem, Globe2, Landmark, LineChart, Lock, Newspaper, Radar, Settings, ShieldCheck, WalletCards } from "lucide-react";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/markets", label: "Market Overview", icon: Globe2 },
  { href: "/gold", label: "Gold Analysis", icon: Gem },
  { href: "/bitcoin", label: "Bitcoin Analysis", icon: Bitcoin },
  { href: "/forex", label: "Forex Analysis", icon: Landmark },
  { href: "/signals", label: "AI Signals", icon: Radar },
  { href: "/journal", label: "Trading Journal", icon: LineChart },
  { href: "/challenge", label: "Challenge Tracker", icon: Crown },
  { href: "/calendar", label: "Economic Calendar", icon: CalendarDays },
  { href: "/whales", label: "Whale Tracker", icon: Activity },
  { href: "/heatmaps", label: "Heatmaps", icon: Flame },
  { href: "/risk", label: "Risk Manager", icon: ShieldCheck },
  { href: "/assistant", label: "AI Assistant", icon: Bot },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/pricing", label: "Pricing", icon: WalletCards },
  { href: "/login", label: "Login/Register", icon: Lock },
  { href: "/admin", label: "Admin", icon: BarChart3 },
  { href: "/news", label: "News", icon: Newspaper }
];

export const pageCopy: Record<string, { eyebrow: string; title: string; description: string; modules: string[] }> = {
  dashboard: {
    eyebrow: "Command Deck",
    title: "Institutional market cockpit",
    description: "A cinematic control room for cross-asset pulse, AI analyst tape, risk limits, and challenge health.",
    modules: ["Live asset pulse", "AI conviction map", "Drawdown firewall", "Session risk tape"]
  },
  markets: {
    eyebrow: "Global Macro Radar",
    title: "Cross-asset market overview",
    description: "BTC, ETH, XAUUSD, forex, DXY, and indices mapped through trend, volatility, sentiment, and macro risk.",
    modules: ["Multi-timeframe bias", "Liquidity zones", "Support/resistance", "Institutional perspective"]
  },
  gold: {
    eyebrow: "XAUUSD Desk",
    title: "Gold specialist intelligence",
    description: "DXY correlation, CPI/FOMC risk, session manipulation, liquidity sweeps, and NY session behavior.",
    modules: ["DXY pressure", "High-impact US news", "NY sweep detector", "FOMC risk protocol"]
  },
  bitcoin: {
    eyebrow: "Crypto Prime Desk",
    title: "Bitcoin specialist intelligence",
    description: "Dominance, ETF-flow placeholders, liquidation zones, whale activity, funding, and open interest.",
    modules: ["Funding rates", "Open interest", "Whale tape", "ETF flow monitor"]
  },
  forex: {
    eyebrow: "FX Matrix",
    title: "Forex structure analysis",
    description: "Major pairs analyzed through DXY, session volatility, relative strength, and clean invalidation levels.",
    modules: ["DXY regime", "London/NY sessions", "Relative strength", "Correlation shifts"]
  },
  signals: {
    eyebrow: "AI Trade Desk",
    title: "Signals that can say no",
    description: "Setups require bias, invalidation, risk-reward, and confidence. Weak trades are rejected by design.",
    modules: ["Entry zones", "Stop loss", "Take profits", "Rejection engine"]
  },
  journal: {
    eyebrow: "Behavior Lab",
    title: "Trading journal with emotional intelligence",
    description: "Track screenshots, notes, emotions, mistakes, outcomes, and AI-detected behavior patterns.",
    modules: ["Emotion tagging", "Mistake taxonomy", "Screenshot archive", "Pattern insights"]
  },
  challenge: {
    eyebrow: "Prop Simulator",
    title: "Funded challenge tracker",
    description: "$50-$500 challenge simulations with 10% growth target, drawdown rules, consistency, and overtrading control.",
    modules: ["FTMO-style rules", "Daily loss lock", "Consistency score", "Revenge-trade detector"]
  },
  calendar: {
    eyebrow: "Macro Clock",
    title: "Economic calendar awareness",
    description: "High-impact news events are treated as risk regimes, not prediction machines.",
    modules: ["CPI", "FOMC", "NFP", "Rate decisions"]
  },
  whales: {
    eyebrow: "Smart Money Tape",
    title: "Whale tracker",
    description: "Large transactions, exchange inflows/outflows, and smart money movement with risk context.",
    modules: ["Large transfers", "Exchange flows", "Wallet clusters", "Risk alerts"]
  },
  heatmaps: {
    eyebrow: "Market Thermals",
    title: "Heatmaps and correlations",
    description: "Crypto and FX heatmaps plus correlation matrix to avoid concentrated hidden exposure.",
    modules: ["Crypto heatmap", "FX heatmap", "Correlation matrix", "Volatility grid"]
  },
  risk: {
    eyebrow: "Capital Firewall",
    title: "Smart risk manager",
    description: "Calculate position size, leverage safety, max risk, daily limits, and account protection warnings.",
    modules: ["Lot sizing", "Leverage guard", "Daily risk cap", "RR validation"]
  },
  assistant: {
    eyebrow: "AI Mentor",
    title: "Institutional trading assistant",
    description: "Calm, professional guidance for setups, macro, chart logic, discipline, and risk-first education.",
    modules: ["Setup critique", "Macro explanations", "Discipline coaching", "No-trade mentor"]
  },
  settings: {
    eyebrow: "Control Layer",
    title: "Settings and integrations",
    description: "Manage profile, alerts, API limits, subscriptions, and execution-risk preferences.",
    modules: ["Profile", "Alerts", "API usage", "Security"]
  },
  pricing: {
    eyebrow: "SaaS Plans",
    title: "Plans for disciplined traders",
    description: "Free, Pro, and Enterprise tiers with transparent limits and no unrealistic performance promises.",
    modules: ["Free plan", "Pro plan", "Enterprise", "Usage limits"]
  },
  login: {
    eyebrow: "Secure Access",
    title: "Login or register",
    description: "Supabase Auth-ready access point for traders, admins, and enterprise teams.",
    modules: ["Email auth", "OAuth-ready", "JWT sessions", "Protected routes"]
  },
  admin: {
    eyebrow: "Operator Console",
    title: "Admin dashboard",
    description: "Users, subscriptions, analytics, API management, usage limits, and operational controls.",
    modules: ["Users", "Subscriptions", "Analytics", "API keys"]
  },
  news: {
    eyebrow: "Sentiment Engine",
    title: "News and macro sentiment",
    description: "Economic and crypto news summarized into risk impact, sentiment, and event awareness.",
    modules: ["Macro news", "Crypto news", "Impact score", "Sentiment"]
  }
};
