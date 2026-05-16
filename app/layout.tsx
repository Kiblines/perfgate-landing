import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PerfGate — Perf + a11y gate for GitHub PRs",
  description:
    "The only GitHub Action that catches perf regressions AND accessibility violations in the same PR comment. Powered by Puppeteer + axe-core. No backend.",
  openGraph: {
    title: "PerfGate",
    description: "Perf + a11y gate for GitHub PRs — readable comments, zero backend.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PerfGate",
    description: "Perf + a11y gate for GitHub PRs — readable comments, zero backend.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-bg text-text antialiased">{children}</body>
    </html>
  );
}
