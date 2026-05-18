import { AppShell } from "@/components/shell";
import { PageDashboard } from "@/components/page-dashboard";
import { pageCopy } from "@/lib/navigation";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(pageCopy).map((section) => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = pageCopy[section];
  if (!page) notFound();

  return (
    <AppShell>
      <PageDashboard page={page} />
    </AppShell>
  );
}
