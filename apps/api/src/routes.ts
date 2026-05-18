import { Router } from "express";
import { z } from "zod";
import { analyzeMarket, calculateRisk, createChallenge, generateTradeSetup, type MarketSymbol } from "@nexora/shared";
import { requireAdmin, requireAuth, type AuthedRequest } from "./middleware/auth";
import { answerAssistant, generateAiMarketBrief } from "./services/aiService";
import { getMarketOverview, getNewsSentiment, getSnapshot, getWhaleTape } from "./services/marketService";

export const router = Router();

const symbolSchema = z.enum(["BTCUSDT", "ETHUSDT", "XAUUSD", "EURUSD", "GBPUSD", "USDJPY", "DXY", "SPX", "NAS100"]);

router.get("/markets/overview", (_req, res) => {
  res.json({ data: getMarketOverview() });
});

router.post("/analysis/market", async (req, res, next) => {
  try {
    const body = z.object({ symbol: symbolSchema }).parse(req.body);
    const snapshot = getSnapshot(body.symbol as MarketSymbol);
    const analysis = analyzeMarket(snapshot);
    const aiBrief = await generateAiMarketBrief(analysis);
    res.json({ data: { snapshot, analysis, aiBrief } });
  } catch (error) {
    next(error);
  }
});

router.post("/setups/generate", (req, res, next) => {
  try {
    const body = z.object({
      symbol: symbolSchema,
      accountBalance: z.number().positive(),
      riskPercent: z.number().min(0).max(5),
      entry: z.number().positive(),
      stopLoss: z.number().positive(),
      takeProfits: z.array(z.number().positive()).min(1),
      bias: z.enum(["bullish", "bearish", "neutral", "no-trade"]),
      confidence: z.number().min(0).max(100)
    }).parse(req.body);
    res.json({ data: generateTradeSetup(body) });
  } catch (error) {
    next(error);
  }
});

router.post("/risk/calculate", (req, res, next) => {
  try {
    const body = z.object({
      accountBalance: z.number().positive(),
      riskPercent: z.number().min(0).max(5),
      entry: z.number().positive(),
      stopLoss: z.number().positive(),
      leverage: z.number().positive().optional(),
      dailyLossUsedPercent: z.number().min(0).optional()
    }).parse(req.body);
    res.json({ data: calculateRisk(body) });
  } catch (error) {
    next(error);
  }
});

router.get("/news", (_req, res) => res.json({ data: getNewsSentiment() }));
router.get("/whales", (_req, res) => res.json({ data: getWhaleTape() }));

router.post("/challenges", requireAuth, (req, res, next) => {
  try {
    const body = z.object({ startingBalance: z.number().min(50).max(500) }).parse(req.body);
    res.status(201).json({ data: createChallenge(body.startingBalance) });
  } catch (error) {
    next(error);
  }
});

router.get("/challenges/:id", requireAuth, (req, res) => {
  res.json({ data: { id: req.params.id, status: "active", note: "Persisted challenge state is backed by Supabase schema." } });
});

router.post("/journal", requireAuth, (req: AuthedRequest, res) => {
  res.status(201).json({ data: { id: crypto.randomUUID(), userId: req.user?.id, ...req.body } });
});

router.get("/journal/insights", requireAuth, (_req, res) => {
  res.json({ data: ["Reduce trades after losses.", "Avoid execution during high-impact news unless plan was written before the event.", "Best sessions show pre-defined invalidation."] });
});

router.post("/assistant/chat", async (req, res, next) => {
  try {
    const body = z.object({ message: z.string().min(2).max(4000) }).parse(req.body);
    res.json({ data: { answer: await answerAssistant(body.message) } });
  } catch (error) {
    next(error);
  }
});

router.post("/alerts/test", requireAuth, (_req, res) => {
  res.json({ data: { delivered: false, note: "Telegram and Discord credentials are required for live delivery." } });
});

router.get("/admin/metrics", requireAuth, requireAdmin, (_req, res) => {
  res.json({ data: { users: 0, subscriptions: 0, aiRequestsToday: 0, apiHealth: "nominal" } });
});
