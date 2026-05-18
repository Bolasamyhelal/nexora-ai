import http from "node:http";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { ZodError } from "zod";
import { config } from "./config";
import { router } from "./routes";
import { attachMarketSocket } from "./websocket";

const app = express();

app.use(helmet());
app.use(cors({ origin: config.webOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "nexora-api", time: new Date().toISOString() });
});

app.use("/api", router);

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) return res.status(400).json({ error: "Invalid request", details: error.flatten() });
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

const server = http.createServer(app);
attachMarketSocket(server);

server.listen(config.port, () => {
  console.log(`NEXORA API listening on ${config.port}`);
});
