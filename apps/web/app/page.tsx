import Link from "next/link";
import { MarketCards } from "@/components/market-cards";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <section className="mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center gap-10">
        <div className="glass rounded-[3rem] p-8 md:p-14">
          <p className="text-xs uppercase tracking-[0.65em] text-aurora">NEXORA AI</p>
          <h1 className="mt-6 max-w-5xl text-6xl font-black tracking-[-0.07em] md:text-8xl">The risk-first AI trading operating system.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-platinum/65">Bloomberg Terminal aesthetics, TradingView workflows, hedge-fund analysis, smart money structure, challenge tracking, market psychology, realtime macro intelligence, and capital preservation by design.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-aurora px-6 py-3 font-bold text-obsidian shadow-glow">Launch Terminal <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-bold text-white hover:bg-white/10">View Plans</Link>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["AI rejects low-quality setups", "Position sizing before conviction", "No profit guarantees"].map((item, index) => (
            <div key={item} className="glass rounded-[1.8rem] p-6">
              {index === 0 ? <Sparkles className="h-6 w-6 text-aurora" /> : <ShieldCheck className="h-6 w-6 text-venom" />}
              <h2 className="mt-4 text-xl font-bold">{item}</h2>
              <p className="mt-2 text-sm leading-6 text-platinum/58">Institutional discipline is embedded into the product instead of added as an afterthought.</p>
            </div>
          ))}
        </div>
        <MarketCards />
      </section>
    </main>
  );
}
