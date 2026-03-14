/**
 * DATA LAYER — Crypto News
 * Source: CoinGecko News endpoint (public, no key required)
 * Responsibility: fetch and normalise headline articles
 */

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";
const MAX_ARTICLES   = 8;

/**
 * @returns {Promise<NewsArticle[]>}
 * @typedef {{ title: string, url: string|null }} NewsArticle
 */
async function fetchCryptoNews() {
  const url = `${COINGECKO_BASE}/news?per_page=${MAX_ARTICLES}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`CoinGecko news responded ${res.status}`);
    const raw = await res.json();

    const articles = Array.isArray(raw.data) ? raw.data
      : Array.isArray(raw) ? raw
      : [];

    return articles.slice(0, MAX_ARTICLES).map(normaliseArticle).filter(Boolean);
  } catch (err) {
    console.error("[data/news] fetch failed:", err.message);
    return [];
  }
}

/** Normalise a raw article object into a consistent shape */
function normaliseArticle(raw) {
  if (!raw) return null;
  const title = raw.title || raw.headline || null;
  if (!title) return null;
  return {
    title,
    url: raw.url || raw.link || null,
  };
}

module.exports = { fetchCryptoNews };
