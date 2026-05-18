import type { Server } from "node:http";
import { WebSocketServer } from "ws";
import { marketSnapshots } from "@nexora/shared";

export function attachMarketSocket(server: Server) {
  const wss = new WebSocketServer({ server, path: "/ws/markets" });

  const interval = setInterval(() => {
    const tick = marketSnapshots.map((snapshot) => ({
      symbol: snapshot.symbol,
      price: Number((snapshot.price * (1 + (Math.random() - 0.5) / 1000)).toFixed(4)),
      updatedAt: new Date().toISOString()
    }));

    const message = JSON.stringify({ type: "market.tick", data: tick });
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) client.send(message);
    });
  }, 2500);

  wss.on("close", () => clearInterval(interval));
  return wss;
}
