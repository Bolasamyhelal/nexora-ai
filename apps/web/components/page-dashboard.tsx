import { MarketCards } from "./market-cards";
import { TerminalPanels } from "./terminal-panels";

export function PageDashboard({ page }: { page: { eyebrow: string; title: string; description: string; modules: string[] } }) {
  return (
    <div className="space-y-4">
      <section className="glass overflow-hidden rounded-[2.4rem] p-7 md:p-10">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.55em] text-aurora">{page.eyebrow}</p>
            <h1 className="mt-5 text-5xl font-black tracking-[-0.05em] md:text-7xl">{page.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-platinum/65">{page.description}</p>
          </div>
          <div className="rounded-[1.5rem] border border-gold/25 bg-gold/10 p-5 shadow-gold">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Risk Mandate</p>
            <p className="mt-2 max-w-xs text-sm text-platinum/70">No profit promises. No forced trades. No weak setups. Capital first.</p>
          </div>
        </div>
      </section>
      <TerminalPanels modules={page.modules} />
      <MarketCards />
    </div>
  );
}
