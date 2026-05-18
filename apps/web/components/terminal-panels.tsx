import { ShieldCheck, Sparkles, TriangleAlert } from "lucide-react";

export function TerminalPanels({ modules }: { modules: string[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="glass rounded-[1.8rem] p-6 lg:col-span-2">
        <div className="mb-5 flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-aurora" />
          <h2 className="text-lg font-bold">AI Analyst Tape</h2>
        </div>
        <div className="space-y-3 font-mono text-sm text-platinum/70">
          {modules.map((module, index) => (
            <div key={module} className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <span className="text-aurora">0{index + 1}</span> / {module}: active risk-first model initialized.
            </div>
          ))}
        </div>
      </section>
      <section className="glass rounded-[1.8rem] p-6">
        <div className="mb-4 flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-venom" />
          <h2 className="text-lg font-bold">Capital Firewall</h2>
        </div>
        <p className="text-4xl font-black text-venom">1.0%</p>
        <p className="mt-2 text-sm text-platinum/58">Default max risk per idea. Increase requires explicit user override and backend policy validation.</p>
        <div className="mt-6 rounded-2xl border border-danger/25 bg-danger/10 p-4 text-sm text-danger">
          <TriangleAlert className="mb-2 h-4 w-4" />
          Weak setups, poor RR, and emotional entries are rejected by design.
        </div>
      </section>
    </div>
  );
}
