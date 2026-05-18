import type { NextFunction, Request, Response } from "express";
import { jwtVerify } from "jose";
import { config } from "../config";

export interface AuthedRequest extends Request {
  user?: { id: string; role: string; email?: string };
}

export async function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const token = req.header("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Missing bearer token" });
  if (!config.supabaseJwtSecret) return res.status(500).json({ error: "JWT secret is not configured" });

  try {
    const secret = new TextEncoder().encode(config.supabaseJwtSecret);
    const { payload } = await jwtVerify(token, secret);
    req.user = {
      id: String(payload.sub),
      role: String(payload.role ?? "authenticated"),
      email: typeof payload.email === "string" ? payload.email : undefined
    };
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== "service_role" && req.user?.role !== "admin") {
    return res.status(403).json({ error: "Admin role required" });
  }
  next();
}
