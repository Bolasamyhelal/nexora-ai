# NEXORA AI Architecture

## Product Principle

NEXORA AI is a risk-first trading operating system. Every analysis, setup, alert, and assistant response must preserve capital, reject weak trades, disclose uncertainty, and avoid profit guarantees.

## System Overview

```txt
User -> Next.js Web -> Supabase Auth
                  -> Express API -> Supabase Postgres
                                 -> Market Data Providers
                                 -> AI Orchestration Layer
                                 -> WebSocket Price/Alert Bus
                                 -> Telegram/Discord/Browser Alerts
```

## Monorepo Structure

```txt
apps/
  web/          Next.js app router UI, SaaS pages, terminal dashboard
  api/          Express REST API, WebSocket server, provider adapters
packages/
  shared/       Typed domain models, risk engine, AI guardrails, analyzers
supabase/
  schema.sql    Tables, indexes, starter RLS policies
docs/
  ARCHITECTURE.md
  DEPLOYMENT.md
```

## Frontend Pages

- Landing Page: cinematic product narrative, pricing, compliance framing
- Dashboard: market pulse, AI analyst tape, account risk, challenge progress
- Market Overview: cross-asset overview for BTC, ETH, XAUUSD, Forex, DXY, indices
- Gold Analysis: XAUUSD specialist module with DXY, CPI/FOMC, sessions, liquidity sweeps
- Bitcoin Analysis: BTC dominance, funding, open interest, whale and ETF-flow placeholders
- Forex Analysis: FX matrix, DXY context, session profiles
- AI Signals: accepted and rejected setups with risk-first reasoning
- Trading Journal: emotions, screenshots, mistakes, AI pattern detection
- Challenge Tracker: FTMO-style simulation, drawdown and consistency rules
- Economic Calendar: high-impact event awareness
- Whale Tracker: large transaction and exchange-flow module
- Heatmaps: crypto/forex heatmaps and correlation matrix
- Risk Manager: lot size, leverage, daily loss, max drawdown controls
- AI Assistant: calm institutional mentor chat
- Settings: user preferences, notifications, API usage
- Pricing: free, pro, enterprise SaaS tiers
- Login/Register: Supabase Auth integration point
- Admin: users, subscriptions, analytics, API management

## Backend API Surface

- `GET /health`: service status
- `GET /api/markets/overview`: aggregated market state
- `POST /api/analysis/market`: AI market analyzer
- `POST /api/setups/generate`: trade setup generation and rejection engine
- `POST /api/risk/calculate`: position sizing and risk validation
- `GET /api/news`: macro and sentiment summary
- `GET /api/whales`: whale tracker placeholder adapter
- `POST /api/challenges`: create challenge simulation
- `GET /api/challenges/:id`: challenge state
- `POST /api/journal`: journal entry
- `GET /api/journal/insights`: AI behavior insights
- `POST /api/assistant/chat`: AI assistant orchestration endpoint
- `POST /api/alerts/test`: Telegram/Discord/browser alert test
- `GET /api/admin/metrics`: protected admin metrics

## AI Workflow

1. Normalize market data from providers.
2. Compute deterministic risk, volatility, and structural signals first.
3. Build a constrained AI prompt with compliance guardrails.
4. Require the model to classify setup quality and reject weak trades.
5. Validate the output with deterministic rules: RR minimum, max risk, daily loss, confidence boundaries.
6. Persist analysis, usage, and audit metadata.

## AI Guardrails

- No guaranteed profits or win-rate promises.
- Always include invalidation and risk.
- Reject poor RR setups and emotionally motivated entries.
- Prefer no-trade when evidence is mixed.
- Explain uncertainty in institutional language.

## SaaS Plans

- Free: delayed data, limited AI analyses, journal basics
- Pro: higher AI limits, realtime alerts, advanced risk/challenge tools
- Enterprise: team dashboard, admin analytics, custom provider limits

## Security

- Supabase Auth JWT validation on protected API routes
- Row-level security in Postgres
- Express rate limiting and Helmet headers
- Service role key only on backend
- Provider keys never exposed to browser
- Audit logs for AI analysis and admin actions

## Realtime

The API starts a WebSocket server that broadcasts a normalized market tick envelope. Initial implementation ships with simulated ticks for local development; provider adapters can replace the tick source without changing the frontend contract.
