/**
 * ANALYSIS LAYER — Prompt Builder
 * Responsibility: construct the Claude system prompt and user context block.
 * Zero API calls here — pure string construction only.
 */

// ─── System Prompt ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a sharp, data-driven crypto market analyst producing a structured JSON market brief.

Output ONLY valid JSON — no markdown fences, preamble, or extra text. Use this exact structure:

{
  "classification": {
    "verdict": "STRONGLY BULLISH" | "BULLISH" | "NEUTRAL" | "BEARISH" | "STRONGLY BEARISH",
    "confidence": "HIGH" | "MEDIUM" | "LOW",
    "reasoning": "One sentence explaining the verdict with specific data points"
  },
  "sentiment": {
    "crypto": {
      "score": <integer -5 to 5>,
      "label": "Positive" | "Neutral" | "Negative",
      "drivers": ["specific driver 1", "specific driver 2"]
    },
    "nasdaq": {
      "score": <integer -5 to 5>,
      "label": "Positive" | "Neutral" | "Negative",
      "correlation": "One sentence on crypto-equity correlation right now"
    },
    "news": {
      "score": <integer -5 to 5>,
      "label": "Positive" | "Neutral" | "Negative",
      "headlines": [
        { "title": "concise summary of headline", "impact": "bullish" | "bearish" | "neutral" }
      ]
    },
    "overall_score": <integer -5 to 5>
  },
  "market_overview": "2-3 sentences: BTC+XRP price action, volume, momentum",
  "market_impact":   "2-3 sentences: macro context, news catalysts, short-term outlook",
  "key_levels": {
    "btc": "Key price zone or level to watch",
    "xrp": "Key price zone or level to watch"
  },
  "summary": "Single punchy sentence — the one thing a trader must know right now"
}

Analyst rules:
- Reference actual prices and percentages from the data
- Nasdaq movement must explicitly inform crypto outlook
- Score each news headline individually before computing news.score
- overall_score must holistically reflect ALL dimensions
- key_levels must cite specific price values, not vague descriptions
- summary is max 20 words — trader-grade directness, no hedging`;

// ─── Context Block Builder ────────────────────────────────────────────────────

/**
 * Build the user context string sent with every Claude request.
 * @param {{ prices, news, macro, fearGreed }} marketData
 * @param {import('./sentiment').PreSentiment} preSentiment
 * @param {string} userMessage
 * @returns {string}
 */
function buildContextBlock({ prices, news, macro, fearGreed }, preSentiment, userMessage) {
  const sections = [
    buildPriceBlock(prices),
    buildMacroBlock(macro),
    buildFearGreedBlock(fearGreed),
    buildNewsBlock(news),
    buildSignalBlock(preSentiment),
    `User question: ${userMessage || "Give me a complete current market analysis."}`,
  ];

  return sections.filter(Boolean).join("\n\n");
}

// ─── Section Builders ─────────────────────────────────────────────────────────

function buildPriceBlock(prices) {
  if (!prices) return "Crypto price data unavailable.";
  const btc = prices.bitcoin;
  const xrp = prices.xrp;

  return [
    "CRYPTO PRICES (24h):",
    btc ? `  BTC: $${Number(btc.price).toLocaleString()} | Δ ${btc.change24h}% | Vol $${(btc.volume24h / 1e9).toFixed(1)}B | MCap $${(btc.marketCap / 1e9).toFixed(0)}B` : "  BTC: unavailable",
    xrp ? `  XRP: $${xrp.price}    | Δ ${xrp.change24h}% | Vol $${(xrp.volume24h / 1e6).toFixed(0)}M | MCap $${(xrp.marketCap / 1e9).toFixed(1)}B`                    : "  XRP: unavailable",
  ].join("\n");
}

function buildMacroBlock(macro) {
  if (!macro?.QQQ) return "Nasdaq/equity data unavailable.";
  const qqq = macro.QQQ;
  const spy = macro.SPY;

  return [
    "MACRO / EQUITIES:",
    qqq ? `  QQQ (Nasdaq-100): $${qqq.price} | Δ ${qqq.change24h}%` : "  QQQ: unavailable",
    spy ? `  SPY (S&P 500):    $${spy.price} | Δ ${spy.change24h}%` : "  SPY: unavailable",
    "  Note: Crypto-equity correlation is often significant for short-term moves.",
  ].join("\n");
}

function buildFearGreedBlock(fearGreed) {
  if (!fearGreed) return null;
  return `FEAR & GREED INDEX: ${fearGreed.value}/100 — "${fearGreed.label}"`;
}

function buildNewsBlock(news) {
  if (!news?.length) return "No news headlines available.";
  const lines = news.slice(0, 7).map((n, i) => `  ${i + 1}. ${n.title}`);
  return ["LATEST HEADLINES:", ...lines].join("\n");
}

function buildSignalBlock(pre) {
  return [
    "PRE-COMPUTED SIGNALS (cross-check, not override):",
    `  Combined score: ${pre.totalScore.toFixed(1)} → ${pre.verdict.label}`,
    `  Price signals:  ${pre.priceSignals.join("; ") || "none"}`,
    `  Macro signals:  ${pre.macroSignals.join("; ") || "none"}`,
  ].join("\n");
}

module.exports = { SYSTEM_PROMPT, buildContextBlock };
