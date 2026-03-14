/**
 * ANALYSIS LAYER — Pre-Computed Sentiment Signals
 * Responsibility: score raw market data before it reaches the AI model.
 * These scores are passed to Claude as cross-check signals, not overrides.
 *
 * Scale: −5 (extremely bearish) → 0 (neutral) → +5 (extremely bullish)
 */

// ─── Price Sentiment ──────────────────────────────────────────────────────────

/**
 * Score crypto price data.
 * @param {import('../data/prices').CryptoPrices|null} prices
 * @returns {{ score: number, signals: string[] }}
 */
function scoreCryptoPrices(prices) {
  if (!prices) return { score: 0, signals: ["Price data unavailable"] };

  let score = 0;
  const signals = [];

  score += scoreSingleAsset("BTC", parseFloat(prices.bitcoin?.change24h), signals, { major: 3, mid: 2, minor: 1 });
  score += scoreSingleAsset("XRP", parseFloat(prices.xrp?.change24h),     signals, { major: 2, mid: 1, minor: 0.5 });

  return { score, signals };
}

/**
 * Score a single asset by its 24h change %.
 * @param {string} symbol
 * @param {number} change
 * @param {string[]} signals  (mutated)
 * @param {{ major: number, mid: number, minor: number }} weights
 */
function scoreSingleAsset(symbol, change, signals, weights) {
  if (isNaN(change)) return 0;

  if      (change > 5)  { signals.push(`${symbol} surging +${change}%`);   return  weights.major; }
  else if (change > 2)  { signals.push(`${symbol} strong +${change}%`);    return  weights.mid;   }
  else if (change > 0)  { signals.push(`${symbol} positive +${change}%`);  return  weights.minor; }
  else if (change < -5) { signals.push(`${symbol} crashing ${change}%`);   return -weights.major; }
  else if (change < -2) { signals.push(`${symbol} weak ${change}%`);       return -weights.mid;   }
  else                  { signals.push(`${symbol} mildly negative`);       return -weights.minor; }
}

// ─── Macro Sentiment ──────────────────────────────────────────────────────────

/**
 * Score Nasdaq/equity data for macro risk-on / risk-off signal.
 * @param {import('../data/macro').MacroData|null} macro
 * @returns {{ score: number, signals: string[] }}
 */
function scoreMacro(macro) {
  if (!macro?.QQQ) return { score: 0, signals: ["Nasdaq data unavailable"] };

  let score = 0;
  const signals = [];

  const qqq = parseFloat(macro.QQQ?.change24h);
  const spy = parseFloat(macro.SPY?.change24h);

  if (!isNaN(qqq)) {
    if      (qqq > 2)    { score += 1.5; signals.push(`QQQ +${qqq}% — strong risk-on`); }
    else if (qqq > 0.5)  { score += 1;   signals.push(`QQQ +${qqq}% — mild risk-on`); }
    else if (qqq > 0)    { score += 0.5; signals.push("QQQ slightly positive"); }
    else if (qqq < -2)   { score -= 1.5; signals.push(`QQQ ${qqq}% — risk-off`); }
    else if (qqq < -0.5) { score -= 1;   signals.push(`QQQ ${qqq}% — equity weakness`); }
    else                 { score -= 0.5; signals.push("QQQ slightly negative"); }
  }

  if (!isNaN(spy)) {
    score += spy > 0 ? 0.25 : -0.25;
  }

  return { score, signals };
}

// ─── Combined Verdict ─────────────────────────────────────────────────────────

/** Map a combined numeric score to a bull/bear label and tier. */
function scoreToVerdict(score) {
  if (score >=  4)   return { label: "STRONGLY BULLISH", tier: 4 };
  if (score >=  1.5) return { label: "BULLISH",          tier: 3 };
  if (score >= -1.5) return { label: "NEUTRAL",          tier: 2 };
  if (score >= -4)   return { label: "BEARISH",          tier: 1 };
  return               { label: "STRONGLY BEARISH",      tier: 0 };
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Build a full pre-computed sentiment summary from raw market data.
 * This is passed to the AI layer as structured context.
 *
 * @param {{ prices, macro }} marketData
 * @returns {PreSentiment}
 * @typedef {{ totalScore: number, priceSignals: string[], macroSignals: string[], verdict: object }} PreSentiment
 */
function computePreSentiment({ prices, macro }) {
  const priceResult = scoreCryptoPrices(prices);
  const macroResult = scoreMacro(macro);
  const totalScore  = priceResult.score + macroResult.score;

  return {
    totalScore,
    priceSignals: priceResult.signals,
    macroSignals: macroResult.signals,
    verdict:      scoreToVerdict(totalScore),
  };
}

module.exports = { computePreSentiment, scoreCryptoPrices, scoreMacro, scoreToVerdict };
