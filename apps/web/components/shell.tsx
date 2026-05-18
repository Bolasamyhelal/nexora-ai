import Link from "next/link";
import { navItems } from "@/lib/navigation";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen px-4 py-4 lg:px-6">
      <div className="mx-auto grid max-w-[1800px] gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="glass sticky top-4 h-fit rounded-[2rem] p-4 lg:h-[calc(100vh-2rem)]">
          <Link href="/" className="mb-6 block rounded-3xl border border-aurora/20 bg-white/5 p-4 shadow-glow">
            <p className="text-xs uppercase tracking-[0.45em] text-aurora">NEXORA</p>
            <h1 className="mt-2 text-2xl font-black tracking-tight">AI Trading OS</h1>
            <p className="mt-2 text-xs text-platinum/55">Capital preservation terminal</p>
          </Link>
          <nav className="grid max-h-[calc(100vh-12rem)] gap-1 overflow-auto pr-1">
            {navItems.slice(0, 17).map((item) => (
              <Link key={item.href} href={item.href} className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-platinum/68 transition hover:bg-white/10 hover:text-white">
                <item.icon className="h-4 w-4 text-aurora/70 transition group-hover:text-aurora" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}
