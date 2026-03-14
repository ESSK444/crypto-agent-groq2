/**
 * DATA LAYER — Macro / Equity Data
 * Source: Yahoo Finance unofficial chart endpoint (public, no key required)
 * Symbols: QQQ (Nasdaq-100 ETF proxy), SPY (S&P 500 ETF proxy)
 * Responsibility: fetch equity prices and derive daily % change
 */

const YAHOO_BASE = "https://query1.finance.yahoo.com/v8/finance/chart";
const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36";

const SYMBOLS = {
  QQQ: "Nasdaq-100 ETF",
  SPY: "S&P 500 ETF",
};

/**
 * @returns {Promise<MacroData>}
 * @typedef {{ price: string, change24h: string, name: string } | null} EquityQuote
 * @typedef {{ QQQ: EquityQuote, SPY: EquityQuote }} MacroData
 */
async function fetchMacroData() {
  const entries = await Promise.all(
    Object.entries(SYMBOLS).map(async ([sym, name]) => {
      const quote = await fetchEquityQuote(sym, name);
      return [sym, quote];
    })
  );
  return Object.fromEntries(entries);
}

/** Fetch and normalise a single equity symbol */
async function fetchEquityQuote(symbol, name) {
  const url = `${YAHOO_BASE}/${symbol}?interval=1d&range=2d`;
  try {
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) throw new Error(`Yahoo Finance responded ${res.status} for ${symbol}`);

    const raw  = await res.json();
    const meta = raw?.chart?.result?.[0]?.meta;
    if (!meta) throw new Error(`No meta block for ${symbol}`);

    const price     = meta.regularMarketPrice;
    const prevClose = meta.chartPreviousClose ?? meta.previousClose ?? null;
    const change    = prevClose != null
      ? (((price - prevClose) / prevClose) * 100).toFixed(2)
      : null;

    return { price: price?.toFixed(2), change24h: change, name };
  } catch (err) {
    console.error(`[data/macro] ${symbol} failed:`, err.message);
    return null;
  }
}

module.exports = { fetchMacroData };
