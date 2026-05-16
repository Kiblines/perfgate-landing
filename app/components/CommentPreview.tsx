/**
 * CommentPreview
 *
 * Faithful HTML reproduction of how a PerfGate PR comment renders on GitHub
 * (dark mode). The content matches the smoke-tested output of
 * formatAggregate() in cli/src/format-markdown.js — same emojis, same table
 * structure, same per-page collapsibles.
 *
 * This is the killer visual on the landing: a reviewer immediately understands
 * "this is what would appear on my PR".
 */

export function CommentPreview() {
  return (
    <div className="gh-preview rounded-xl border border-gh-border bg-gh-bg overflow-hidden shadow-2xl shadow-black/40">
      {/* Fake GitHub comment header */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-gh-border bg-gh-card text-xs text-gh-muted">
        <div className="w-6 h-6 rounded-full bg-accent/30 flex items-center justify-center text-[10px] font-bold text-accent">
          PG
        </div>
        <span className="text-gh-text font-medium">github-actions[bot]</span>
        <span>commented just now</span>
        <span className="ml-auto text-gh-muted">•••</span>
      </div>

      {/* Comment body */}
      <div className="px-5 py-4 text-gh-text text-[13.5px] leading-relaxed font-sans space-y-3 max-h-[640px] overflow-y-auto">
        {/* Title */}
        <h2 className="text-[20px] font-semibold text-gh-text mt-0">
          🛑 Performance & accessibility impact — 1 of 3 pages failing
        </h2>

        {/* TLDR */}
        <p className="text-gh-text">
          📈 <strong>2 perf regressions</strong> · ♿ <strong>1 new a11y violation</strong>
        </p>

        {/* Aggregate table */}
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-gh-border">
                <th className="text-left py-2 px-2 font-semibold text-gh-text">Page</th>
                <th className="text-left py-2 px-2 font-semibold text-gh-text">Status</th>
                <th className="text-left py-2 px-2 font-semibold text-gh-text">Perf</th>
                <th className="text-left py-2 px-2 font-semibold text-gh-text">A11y</th>
              </tr>
            </thead>
            <tbody>
              <Row name="Home"    status="🛑 fail" perf="stable" a11y="🆕 1 (1 c)" />
              <Row name="Pricing" status="✅ pass" perf="🔴 1 regressed" a11y="no change" />
              <Row name="Login"   status="✅ pass" perf="stable" a11y="no change" />
            </tbody>
          </table>
        </div>

        {/* Collapsible — Home (open) */}
        <Collapsible
          open
          summary={
            <>🛑 <strong>Home</strong> — fail · <code className="text-[12px] bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">https://example.com/</code></>
          }
        >
          {/* Nested perf */}
          <Collapsible
            open
            summary={<>📊 Performance — 0 regressed · 0 improved · 8 stable (threshold 10%)</>}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px] border-collapse mt-2">
                <thead>
                  <tr className="border-b border-gh-border text-gh-muted">
                    <th className="text-left py-1.5 px-2 font-medium">Metric</th>
                    <th className="text-right py-1.5 px-2 font-medium">Baseline</th>
                    <th className="text-right py-1.5 px-2 font-medium">Candidate</th>
                    <th className="text-right py-1.5 px-2 font-medium">Δ</th>
                    <th className="text-right py-1.5 px-2 font-medium">%</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  <MetricRow icon="⚪" label="Load time"    base="1240 ms"  cand="1198 ms"  delta="-42 ms"  pct="-3.39%" />
                  <MetricRow icon="⚪" label="JS heap used" base="12.84 MB" cand="13.10 MB" delta="+0.26 MB" pct="+2.02%" />
                  <MetricRow icon="🔴" label="Script duration" base="145 ms" cand="198 ms" delta="+53 ms" pct="+36.6%" tone="bad" />
                </tbody>
              </table>
            </div>
          </Collapsible>

          {/* Nested a11y */}
          <Collapsible
            open
            summary={<>♿ Accessibility — 1 new · 0 fixed · 3 pre-existing (axe-core)</>}
          >
            <p className="text-[13px] text-gh-text mt-2">
              <strong>Totals</strong>: baseline 3 violations → candidate 4 violations.
            </p>
            <h4 className="text-[13.5px] font-semibold mt-3 mb-1">🆕 New violations</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-[12.5px] border-collapse">
                <thead>
                  <tr className="border-b border-gh-border text-gh-muted">
                    <th className="text-left py-1.5 px-2 font-medium">Impact</th>
                    <th className="text-left py-1.5 px-2 font-medium">Rule</th>
                    <th className="text-right py-1.5 px-2 font-medium">Nodes</th>
                    <th className="text-left py-1.5 px-2 font-medium">Help</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gh-border/40">
                    <td className="py-1.5 px-2">🟥 critical</td>
                    <td className="py-1.5 px-2">
                      <code className="font-mono text-[12px] bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">aria-required-children</code>
                      <span className="text-gh-muted"> — ARIA role must contain required children</span>
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono">1</td>
                    <td className="py-1.5 px-2"><a className="text-gh-link hover:underline" href="#">link</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Collapsible>
        </Collapsible>

        {/* Collapsible — Pricing (collapsed) */}
        <Collapsible
          summary={
            <>✅ <strong>Pricing</strong> — pass · <code className="text-[12px] bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">https://example.com/pricing</code></>
          }
        />

        {/* Collapsible — Login (collapsed) */}
        <Collapsible
          summary={
            <>✅ <strong>Login</strong> — pass · <code className="text-[12px] bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">https://example.com/login</code></>
          }
        />

        <p className="text-[11px] text-gh-muted pt-2">Generated 2026-05-13T22:05:00Z</p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

function Row({ name, status, perf, a11y }: { name: string; status: string; perf: string; a11y: string }) {
  return (
    <tr className="border-b border-gh-border/40 last:border-0">
      <td className="py-2 px-2"><strong>{name}</strong></td>
      <td className="py-2 px-2">{status}</td>
      <td className="py-2 px-2 text-gh-muted">{perf}</td>
      <td className="py-2 px-2 text-gh-muted">{a11y}</td>
    </tr>
  );
}

function MetricRow({
  icon, label, base, cand, delta, pct, tone,
}: {
  icon: string; label: string; base: string; cand: string; delta: string; pct: string; tone?: "bad" | "good";
}) {
  const toneCls = tone === "bad" ? "text-bad" : tone === "good" ? "text-ok" : "text-gh-text";
  return (
    <tr className="border-b border-gh-border/30 last:border-0">
      <td className="py-1.5 px-2 font-sans"><span className="mr-1">{icon}</span>{label}</td>
      <td className="py-1.5 px-2 text-right">{base}</td>
      <td className="py-1.5 px-2 text-right">{cand}</td>
      <td className={`py-1.5 px-2 text-right ${toneCls}`}>{delta}</td>
      <td className={`py-1.5 px-2 text-right ${toneCls}`}>{pct}</td>
    </tr>
  );
}

function Collapsible({
  summary,
  children,
  open = false,
}: {
  summary: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details
      open={open}
      className="border border-gh-border rounded-md bg-gh-card/40 [&[open]>summary]:border-b [&[open]>summary]:border-gh-border"
    >
      <summary className="px-3 py-2 cursor-pointer text-[13px] text-gh-text hover:bg-gh-card list-none flex items-center gap-2 select-none">
        <svg width="10" height="10" viewBox="0 0 10 10" className="text-gh-muted shrink-0 transition-transform [details[open]>summary>&]:rotate-90">
          <path d="M3 1 L7 5 L3 9" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
        <span>{summary}</span>
      </summary>
      {children ? <div className="px-3 py-2 space-y-2">{children}</div> : null}
    </details>
  );
}
