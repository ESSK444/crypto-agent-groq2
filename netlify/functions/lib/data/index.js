/**
 * DATA LAYER — Aggregate Fetcher
 * Single entry-point that fires all data sources in parallel.
 * Add new sources here — the rest of the stack never touches raw APIs.
 */

const { fetchCryptoPrices } = require("./prices");
const { fetchCryptoNews }   = require("./news");
const { fetchMacroData }    = require("./macro");
const { fetchFearGreed }    = require("./fearGreed");

/**
 * Fetch all market data sources concurrently.
 * Each source fails independently — partial results are always returned.
 *
 * @returns {Promise<MarketData>}
 * @typedef {{ prices, news, macro, fearGreed, fetchedAt: string }} MarketData
 */
async function fetchAllMarketData() {
  const [prices, news, macro, fearGreed] = await Promise.all([
    fetchCryptoPrices(),
    fetchCryptoNews(),
    fetchMacroData(),
    fetchFearGreed(),
  ]);

  return {
    prices,
    news,
    macro,
    fearGreed,
    fetchedAt: new Date().toISOString(),
  };
}

module.exports = { fetchAllMarketData };
