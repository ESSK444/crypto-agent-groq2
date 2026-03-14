/**
 * FRONTEND API LAYER — Agent Client
 * Single function responsible for communicating with /api/agent.
 * All fetch logic, error handling, and response shaping lives here.
 * Components never call fetch() directly.
 */

import { API_ENDPOINT } from "../../constants";

/**
 * Send a message to the AI agent and receive a full market analysis response.
 *
 * @param {string} message - The user's question or prompt
 * @returns {Promise<AgentResponse>}
 *
 * @typedef {{
 *   prices:       import('../../../netlify/functions/lib/data/prices').CryptoPrices,
 *   news:         import('../../../netlify/functions/lib/data/news').NewsArticle[],
 *   macro:        object,
 *   fearGreed:    object|null,
 *   preSentiment: object,
 *   analysis:     object,
 *   timestamp:    string,
 * }} AgentResponse
 */
export async function fetchAnalysis(message) {
  const res = await fetch(API_ENDPOINT, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ message }),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }

  const data = await res.json();

  if (!data.success) {
    throw new Error(data.error || "Agent returned an unknown error");
  }

  return {
    prices:       data.prices       ?? null,
    news:         data.news         ?? [],
    macro:        data.macro        ?? null,
    fearGreed:    data.fearGreed    ?? null,
    preSentiment: data.preSentiment ?? null,
    analysis:     data.analysis     ?? null,
    timestamp:    data.timestamp    ?? new Date().toISOString(),
  };
}
