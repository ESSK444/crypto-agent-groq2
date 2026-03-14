/**
 * DATA LAYER — Crypto Prices
 * Source: CoinGecko public API (no key required)
 * Responsibility: fetch raw price data and normalise to a common shape
 */

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

const ASSET_IDS = {
  BTC: "bitcoin",
  XRP: "ripple",
};

/**
 * @returns {Promise<CryptoPrices|null>}
 * @typedef {{ price: number, change24h: string, marketCap: number, volume24h: number }} AssetPrice
 * @typedef {{ bitcoin: AssetPrice, xrp: AssetPrice }} CryptoPrices
 */
async function fetchCryptoPrices() {
  const ids = Object.values(ASSET_IDS).join(",");
  const url =
    `${COINGECKO_BASE}/simple/price` +
    `?ids=${ids}&vs_currencies=usd` +
    `&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`CoinGecko responded ${res.status}`);
    const raw = await res.json();

    return {
      bitcoin: normaliseAsset(raw.bitcoin),
      xrp:     normaliseAsset(raw.ripple),
    };
  } catch (err) {
    console.error("[data/prices] fetch failed:", err.message);
    return null;
  }
}

/** Normalise a raw CoinGecko coin object into a consistent shape */
function normaliseAsset(raw) {
  if (!raw) return null;
  return {
    price:     raw.usd               ?? null,
    change24h: raw.usd_24h_change != null ? Number(raw.usd_24h_change).toFixed(2) : null,
    marketCap: raw.usd_market_cap   ?? null,
    volume24h: raw.usd_24h_vol      ?? null,
  };
}

module.exports = { fetchCryptoPrices };
