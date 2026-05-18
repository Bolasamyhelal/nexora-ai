# Deployment Guide

## 1. Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Enable email/password and any OAuth providers you need.
4. Copy project URL, anon key, service role key, and JWT secret into environment variables.

## 2. Frontend on Vercel

1. Import the repository into Vercel.
2. Set root directory to `apps/web` or configure monorepo build settings.
3. Build command: `npm run build --workspace @nexora/web`.
4. Output: Next.js default.
5. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_API_URL`, and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.

## 3. Backend

Deploy `apps/api` to a low-cost Node host such as Render, Railway, Fly.io, or a small VPS.

Required command examples:

```bash
npm install
npm run build --workspace @nexora/api
npm run start --workspace @nexora/api
```

Set backend-only variables: `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET`, AI keys, market data keys, Stripe secret, Telegram token, and Discord webhook.

## 4. Stripe

1. Create Free, Pro, and Enterprise products.
2. Store Stripe customer and subscription IDs in `subscriptions`.
3. Configure webhook endpoint: `/api/billing/webhook` when billing handlers are added.
4. Enforce API limits through `api_usage` and plan metadata.

## 5. Security Checklist

- Never expose service role, AI, market-data, or Stripe secret keys to the frontend.
- Keep RLS enabled on user-owned tables.
- Apply stricter CORS origins in production.
- Add WAF/CDN protection for public APIs.
- Enable Supabase audit logs and database backups.
- Review model prompts and outputs for financial-compliance language.

## 6. Production Hardening Roadmap

- Replace simulated WebSocket ticks with Binance/Twelve Data streams.
- Add queue-backed AI jobs for heavy analysis.
- Add Stripe webhook processing and usage metering.
- Add Playwright smoke tests for critical user journeys.
- Add observability with Sentry and structured API logs.
