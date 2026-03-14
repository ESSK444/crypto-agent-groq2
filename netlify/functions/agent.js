/**
 * API LAYER — /api/agent
 * Netlify serverless function entry point.
 *
 * Responsibility: HTTP concerns only.
 *   - Parse request
 *   - Call data layer
 *   - Call analysis layer
 *   - Return response
 *
 * Nothing in this file fetches data or builds prompts directly.
 */

const { fetchAllMarketData } = require("./lib/data");
const { runAnalysis }        = require("./lib/analysis");
const { ok, error, requireMethod, parseBody } = require("./lib/http");

exports.handler = async function (event) {
  // Guard HTTP method
  const methodError = requireMethod(event, ["POST"]);
  if (methodError) return methodError;

  try {
    const { message = "" } = parseBody(event);

    // Fetch all market data in parallel (data layer)
    const marketData = await fetchAllMarketData();

    // Run analysis pipeline (analysis layer)
    const { preSentiment, analysis } = await runAnalysis(marketData, message);

    // Return unified response
    return ok({
      prices:       marketData.prices,
      news:         marketData.news,
      macro:        marketData.macro,
      fearGreed:    marketData.fearGreed,
      preSentiment,
      analysis,
      timestamp:    marketData.fetchedAt,
    });
  } catch (err) {
    console.error("[agent] handler error:", err);
    return error(err.message);
  }
};
