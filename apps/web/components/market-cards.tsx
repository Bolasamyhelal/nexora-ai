import { analyzeMarket, marketSnapshots } from "@nexora/shared";

export function MarketCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {marketSnapshots.map((snapshot) => {
        const analysis = analyzeMarket(snapshot);
        return (
          <article key={snapshot.symbol} className="glass rounded-[1.6rem] p-5 transition hover:-translate-y-1 hover:shadow-glow">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-platinum/45">{snapshot.assetClass}</p>
                <h3 className="mt-2 text-2xl font-black">{snapshot.symbol}</h3>
              </div>
              <span className="rounded-full border border-aurora/30 bg-aurora/10 px-3 py-1 text-xs text-aurora">{analysis.bias}</span>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <p className="terminal-text text-3xl font-black">{snapshot.price.toLocaleString()}</p>
              <p className={snapshot.change24h >= 0 ? "text-venom" : "text-danger"}>{snapshot.change24h}%</p>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-aurora to-venom" style={{ width: `${analysis.confidence}%` }} />
            </div>
            <p className="mt-4 text-sm leading-6 text-platinum/62">{analysis.institutionalPerspective}</p>
          </article>
        );
      })}
    </div>
  );
}
