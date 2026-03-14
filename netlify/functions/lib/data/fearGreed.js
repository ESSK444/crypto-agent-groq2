/**
 * DATA LAYER — Fear & Greed Index
 * Source: alternative.me/fng (public, no key required)
 * Responsibility: fetch current sentiment score and label
 */

const FNG_URL = "https://api.alternative.me/fng/?limit=1";

/**
 * @returns {Promise<FearGreedResult|null>}
 * @typedef {{ value: number, label: string }} FearGreedResult
 */
async function fetchFearGreed() {
  try {
    const res = await fetch(FNG_URL);
    if (!res.ok) throw new Error(`FNG API responded ${res.status}`);
    const raw   = await res.json();
    const entry = raw?.data?.[0];
    if (!entry) throw new Error("Empty FNG response");

    return {
      value: parseInt(entry.value, 10),
      label: entry.value_classification,
    };
  } catch (err) {
    console.error("[data/fearGreed] fetch failed:", err.message);
    return null;
  }
}

module.exports = { fetchFearGreed };
