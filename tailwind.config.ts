import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0a0b",
          raised: "#141417",
          card: "#1a1a1f",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.08)",
          strong: "rgba(255,255,255,0.14)",
        },
        text: {
          DEFAULT: "#e8e8ea",
          muted: "#9a9aa3",
          dim: "#5a5a63",
        },
        accent: {
          DEFAULT: "#7c6aff",
          dim: "rgba(124,106,255,0.14)",
        },
        gh: {
          // GitHub PR comment palette (approximate)
          bg: "#0d1117",
          card: "#161b22",
          border: "#30363d",
          text: "#e6edf3",
          muted: "#7d8590",
          link: "#2f81f7",
        },
        ok: "#34d399",
        warn: "#fbbf24",
        bad: "#f87171",
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
