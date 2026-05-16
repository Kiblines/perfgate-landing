# PerfGate – Landing

Marketing site for [PerfGate](../). Single-page Next.js 15 app with Tailwind, static-exportable, deployable on Vercel in one click.

## Local dev

```bash
cd landing
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Push this repo to GitHub (already at `Kiblines/extension-perf`).
2. Go to https://vercel.com/new and import the repo.
3. In the import config:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `landing` ← **important**, the landing lives in a subdirectory
   - **Build Command**: (leave default `next build`)
   - **Output Directory**: (leave default `.next`)
   - **Install Command**: (leave default `npm install`)
4. Click Deploy.

That's it. Vercel will give you a `*.vercel.app` URL. You can later assign a custom domain (e.g. `perfgate.dev`) from the project's Settings → Domains tab.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript** strict
- **Tailwind CSS 3** (PostCSS)
- **No external runtime deps** — system fonts, inline SVGs, no analytics, no auth, no DB

## What's intentionally NOT here

- No newsletter / form (would need a backend or third-party)
- No analytics (no Plausible / GA / Vercel Analytics yet)
- No pricing page (TBD — currently MVP, free)
- No blog / docs (docs live in the main repo READMEs)
- No "Try it" interactive demo (would need browser-side Puppeteer, which doesn't work)

When ready, the obvious next steps are: custom domain → Plausible analytics → a `/docs` route that pulls Markdown from the main repo at build time.

## Structure

```
landing/
├── app/
│   ├── layout.tsx          metadata + body wrapper
│   ├── page.tsx            the entire landing (nav, hero, sections, footer)
│   ├── globals.css         tailwind directives + minor base styles
│   └── components/
│       └── CommentPreview.tsx   HTML reproduction of the PR comment
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```
