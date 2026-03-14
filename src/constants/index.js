/**
 * FRONTEND — Shared Constants
 * Single source of truth for config, labels, theme values, and prompt templates.
 */

// ─── API ──────────────────────────────────────────────────────────────────────
export const API_ENDPOINT = "/api/agent";

// ─── Quick Prompts ────────────────────────────────────────────────────────────
export const QUICK_PROMPTS = [
  { label: "Full Analysis",   icon: "◎", text: "Give me a full market analysis" },
  { label: "BTC Outlook",     icon: "₿", text: "What's the BTC outlook right now?" },
  { label: "XRP Signals",     icon: "✦", text: "XRP signals and key levels" },
  { label: "Nasdaq Impact",   icon: "▦", text: "How is Nasdaq affecting crypto today?" },
  { label: "News Summary",    icon: "⊞", text: "Summarize the most important crypto news" },
  { label: "Risk Assessment", icon: "⚠", text: "What's the current risk level for crypto?" },
];

// ─── Verdict Display Config ───────────────────────────────────────────────────
export const VERDICT_CONFIG = {
  "STRONGLY BULLISH": { color: "#10d98c", bg: "rgba(16,217,140,0.08)",  icon: "▲▲", glow: "0 0 20px rgba(16,217,140,0.15)" },
  "BULLISH":          { color: "#34d399", bg: "rgba(52,211,153,0.07)",   icon: "▲",  glow: "0 0 16px rgba(52,211,153,0.1)"  },
  "NEUTRAL":          { color: "#fbbf24", bg: "rgba(251,191,36,0.07)",   icon: "◆",  glow: "0 0 16px rgba(251,191,36,0.1)"  },
  "BEARISH":          { color: "#fb923c", bg: "rgba(251,146,60,0.07)",   icon: "▼",  glow: "0 0 16px rgba(251,146,60,0.1)"  },
  "STRONGLY BEARISH": { color: "#f43f5e", bg: "rgba(244,63,94,0.08)",    icon: "▼▼", glow: "0 0 20px rgba(244,63,94,0.15)"  },
};

export const CONFIDENCE_COLORS = {
  HIGH:   "#10d98c",
  MEDIUM: "#fbbf24",
  LOW:    "#f43f5e",
};

export const IMPACT_CONFIG = {
  bullish: { color: "#10d98c", icon: "↑" },
  bearish: { color: "#f43f5e", icon: "↓" },
  neutral: { color: "#8898aa", icon: "→" },
};

// ─── Asset Display Config ─────────────────────────────────────────────────────
export const ASSET_CONFIG = {
  BTC: { name: "Bitcoin", color: "var(--gold)"   },
  XRP: { name: "Ripple",  color: "var(--blue)"   },
  QQQ: { name: "Nasdaq-100 ETF", color: "var(--blue)"   },
  SPY: { name: "S&P 500 ETF",    color: "var(--violet)" },
};
