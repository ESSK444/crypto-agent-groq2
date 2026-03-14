/**
 * ANALYSIS LAYER — Pipeline Orchestrator
 * Wires together: sentiment scoring → prompt building → Claude call
 * Consumers call runAnalysis() and receive a complete AnalysisResult.
 */

const { computePreSentiment } = require("./sentiment");
const { SYSTEM_PROMPT, buildContextBlock } = require("./prompt");
const { callClaude } = require("./claude");

/**
 * Run the full analysis pipeline.
 *
 * @param {import('../data/index').MarketData} marketData
 * @param {string} userMessage
 * @returns {Promise<AnalysisResult>}
 *
 * @typedef {{ preSentiment: object, analysis: object }} AnalysisResult
 */
async function runAnalysis(marketData, userMessage = "") {
  // Step 1: pre-compute deterministic signals from raw data
  const preSentiment = computePreSentiment({
    prices: marketData.prices,
    macro:  marketData.macro,
  });

  // Step 2: build the context string the AI will receive
  const contextBlock = buildContextBlock(marketData, preSentiment, userMessage);

  // Step 3: call Claude and get structured JSON back
  const analysis = await callClaude(SYSTEM_PROMPT, contextBlock);

  return { preSentiment, analysis };
}

module.exports = { runAnalysis };
