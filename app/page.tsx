import { CommentPreview } from "./components/CommentPreview";

const GITHUB_URL = "https://github.com/Kiblines/extension-perf";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ----- Nav ------------------------------------------------------- */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="font-mono text-[15px] font-medium tracking-tight">PerfGate</span>
            <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full border border-border text-text-muted font-mono uppercase tracking-wider">
              MVP
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="text-sm text-text-muted hover:text-text transition-colors hidden sm:block">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-text-muted hover:text-text transition-colors hidden sm:block">
              How it works
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-3 py-1.5 rounded-md border border-border-strong hover:bg-bg-raised transition-colors"
            >
              GitHub →
            </a>
          </div>
        </div>
      </nav>

      {/* ----- Hero ------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-bg-raised text-[11px] text-text-muted font-mono uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Open-source · MIT · no backend required
          </div>
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.05] mb-6">
            Catch perf <span className="text-accent">and</span> a11y regressions
            <br />
            on every pull request.
          </h1>
          <p className="text-xl text-text-muted leading-relaxed max-w-2xl mb-10">
            The only GitHub Action that posts a single, readable PR comment combining
            <strong className="text-text"> performance metrics</strong> and{" "}
            <strong className="text-text">axe-core accessibility violations</strong> — across all your critical pages.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-white rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              View on GitHub
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8m0 0L7 3m4 4L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#preview"
              className="inline-flex items-center gap-2 px-5 py-3 border border-border-strong rounded-md font-medium hover:bg-bg-raised transition-colors"
            >
              See the PR comment
            </a>
          </div>
        </div>
      </section>

      {/* ----- Problem statement ---------------------------------------- */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-border">
        <div className="grid md:grid-cols-3 gap-6">
          <Problem
            title="Lighthouse CI"
            issue="Free and powerful, but the YAML config is byzantine and the PR comment is a wall of unreadable numbers."
          />
          <Problem
            title="Pa11y CI"
            issue="Does the accessibility job, but its PR comment is a flat text dump that nobody on the team actually reads."
          />
          <Problem
            title="SpeedCurve / Calibre"
            issue="Beautiful dashboards. $300+/month. Overkill for indie SaaS and small teams that just need a CI gate."
          />
        </div>
        <p className="text-center text-text-muted mt-10 text-lg">
          PerfGate is the missing in-between: <span className="text-text">zero-config, perf + a11y, in one PR comment, on a free tier you self-host.</span>
        </p>
      </section>

      {/* ----- Preview --------------------------------------------------- */}
      <section id="preview" className="max-w-6xl mx-auto px-6 py-16 border-t border-border">
        <div className="text-center mb-10">
          <p className="text-sm font-mono uppercase tracking-wider text-text-muted mb-3">
            The PR comment
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">
            This is what reviewers see.
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Status line at a glance, compact per-page table, full perf + a11y details one click away.
            Updates in place on subsequent pushes — no comment spam.
          </p>
        </div>
        <CommentPreview />
      </section>

      {/* ----- Features grid -------------------------------------------- */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-sm font-mono uppercase tracking-wider text-text-muted mb-3">
            What it does
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Two dimensions. One comment.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Feature
            icon="📊"
            title="Performance metrics"
            body="JS heap, script duration, layout count, network requests, load time. All captured via the Chrome DevTools Protocol."
          />
          <Feature
            icon="♿"
            title="Accessibility violations"
            body="Full axe-core ruleset (WCAG 2.1 A + AA + best-practice). Tracks new / fixed / changed violations per page."
          />
          <Feature
            icon="📑"
            title="Multi-URL via YAML"
            body="One config, every critical page. Per-page thresholds, env var interpolation, env-aware preview URLs."
          />
          <Feature
            icon="🤖"
            title="GitHub Action"
            body="Composite action. No Docker, no custom runner. Drop a 4-line workflow and you're done."
          />
          <Feature
            icon="🚫"
            title="No backend, no SaaS"
            body="Reports live on the runner and in the PR comment. Zero hosting, zero recurring infrastructure cost."
          />
          <Feature
            icon="🟣"
            title="Smart verdict"
            body="Perf threshold per metric. A11y fails only on NEW critical/serious violations — pre-existing issues don't block legacy codebases."
          />
        </div>
      </section>

      {/* ----- How it works --------------------------------------------- */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-16 border-t border-border">
        <div className="text-center mb-12">
          <p className="text-sm font-mono uppercase tracking-wider text-text-muted mb-3">
            Three steps
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            From zero to PR comment in 5 minutes.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Step
            n={1}
            title="Drop a config file"
            body="A perfgate.config.yml at the root of your repo. Lists the pages you care about with their baseline URLs."
            code={`url-base: "https://pr-\${PR_NUMBER}.preview.example.com"
baseline-url-base: "https://example.com"
pages:
  - name: Home
    path: /
  - name: Pricing
    path: /pricing`}
          />
          <Step
            n={2}
            title="Add the workflow"
            body="A single GitHub Actions workflow that runs PerfGate on every PR. ~10 lines of YAML, no extra config."
            code={`- uses: Kiblines/extension-perf/.github/actions/perfgate@main
  with:
    config: perfgate.config.yml
    github-token: \${{ secrets.GITHUB_TOKEN }}`}
          />
          <Step
            n={3}
            title="Open a PR"
            body="PerfGate measures both baseline and candidate, compares them, and posts a single comment. Updates in place on push."
            code={`✅ Performance & a11y impact — all clear
_No tracked perf or a11y change vs baseline._`}
          />
        </div>
      </section>

      {/* ----- CTA ------------------------------------------------------- */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            Try it on your next PR.
          </h2>
          <p className="text-text-muted mb-8">
            Free, open-source, self-hosted via your existing GitHub Actions runner.
            Hosted dashboard with history & alerts coming later — currently figuring out pricing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-white rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Get it on GitHub
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8m0 0L7 3m4 4L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href={`${GITHUB_URL}/blob/main/.github/actions/perfgate/README.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-border-strong rounded-md font-medium hover:bg-bg-raised transition-colors"
            >
              Read the docs
            </a>
          </div>
        </div>
      </section>

      {/* ----- Footer ---------------------------------------------------- */}
      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-text-muted flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-mono">PerfGate · MVP</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">GitHub</a>
            <a href={`${GITHUB_URL}/blob/main/cli/README.md`} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">CLI</a>
            <a href={`${GITHUB_URL}/blob/main/.github/actions/perfgate/README.md`} target="_blank" rel="noopener noreferrer" className="hover:text-text transition-colors">Action</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pb-8 text-xs text-text-dim">
          Originally started as a Chrome extension for monitoring installed extensions (requires Chrome Dev/Canary).
          Pivoted to a generic CI gate when the addressable market became obvious.
        </div>
      </footer>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function Problem({ title, issue }: { title: string; issue: string }) {
  return (
    <div className="p-5 rounded-lg border border-border bg-bg-raised">
      <div className="text-sm font-mono text-text-muted mb-2">{title}</div>
      <p className="text-text leading-relaxed">{issue}</p>
    </div>
  );
}

function Feature({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="p-5 rounded-lg border border-border bg-bg-raised hover:border-border-strong transition-colors">
      <div className="text-2xl mb-3">{icon}</div>
      <h3 className="font-semibold text-text mb-2">{title}</h3>
      <p className="text-sm text-text-muted leading-relaxed">{body}</p>
    </div>
  );
}

function Step({ n, title, body, code }: { n: number; title: string; body: string; code: string }) {
  return (
    <div className="p-5 rounded-lg border border-border bg-bg-raised">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-6 h-6 rounded-full bg-accent/15 text-accent text-xs font-mono flex items-center justify-center">
          {n}
        </span>
        <h3 className="font-semibold text-text">{title}</h3>
      </div>
      <p className="text-sm text-text-muted leading-relaxed mb-4">{body}</p>
      <pre className="text-[11.5px] font-mono bg-bg-card p-3 rounded border border-border overflow-x-auto leading-relaxed">
        {code}
      </pre>
    </div>
  );
}
