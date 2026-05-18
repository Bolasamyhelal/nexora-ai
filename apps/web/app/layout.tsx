import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXORA AI | Institutional Trading OS",
  description: "Risk-first AI trading operating system for institutional-style analysis, journaling, challenge tracking, and market intelligence.",
  keywords: ["AI trading", "risk management", "market analysis", "prop firm simulator", "trading journal"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
