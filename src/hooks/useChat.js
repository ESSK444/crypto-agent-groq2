/**
 * FRONTEND — useChat Hook
 * Owns the complete chat state: message list, loading flag, and send action.
 * Components that need chat functionality consume this hook — they never
 * manage message arrays or call the API themselves.
 */

import { useState, useCallback } from "react";
import { fetchAnalysis } from "../lib/api/agentClient";
import { fmt } from "../lib/formatters";

const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const WELCOME_MESSAGE = {
  id:   0,
  role: "assistant",
  time: now(),
  analysis: {
    classification: {
      verdict:    "NEUTRAL",
      confidence: "HIGH",
      reasoning:  "Ready to analyse. Ask a question to fetch live prices, Nasdaq data, news, and generate a full market brief.",
    },
    summary:         "Waiting for your first query — I'll pull real-time data and generate a structured analysis.",
    sentiment:       null,
    market_overview: "Welcome to CryptoAgent. I connect to CoinGecko for live BTC and XRP prices, Yahoo Finance for Nasdaq sentiment, and the latest crypto headlines — then synthesise everything into a trader-grade brief.",
    market_impact:   null,
    key_levels:      null,
  },
};

/**
 * @returns {{
 *   messages: Message[],
 *   loading:  boolean,
 *   sendMessage: (text?: string) => Promise<void>,
 *   latestData: LatestData,
 * }}
 *
 * @typedef {{ id: number, role: string, time: string, [key: string]: any }} Message
 * @typedef {{ prices, macro, fearGreed, news }} LatestData
 */
export function useChat() {
  const [messages,   setMessages]   = useState([WELCOME_MESSAGE]);
  const [loading,    setLoading]    = useState(false);
  const [latestData, setLatestData] = useState({ prices: null, macro: null, fearGreed: null, news: null });

  const sendMessage = useCallback(async (text = "") => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const timestamp = now();

    // Append user message + loading placeholder
    setMessages(prev => [
      ...prev,
      { id: Date.now(),     role: "user",      content: trimmed, time: timestamp },
      { id: Date.now() + 1, role: "assistant", loading: true,    time: timestamp },
    ]);
    setLoading(true);

    try {
      const data = await fetchAnalysis(trimmed);

      // Persist latest market data for the sidebar panels
      setLatestData({
        prices:    data.prices,
        macro:     data.macro,
        fearGreed: data.fearGreed,
        news:      data.news,
      });

      // Replace loading placeholder with real response
      setMessages(prev => [
        ...prev.filter(m => !m.loading),
        {
          id:        Date.now() + 2,
          role:      "assistant",
          time:      fmt.time(data.timestamp),
          prices:    data.prices,
          news:      data.news,
          macro:     data.macro,
          fearGreed: data.fearGreed,
          analysis:  data.analysis,
          timestamp: data.timestamp,
        },
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev.filter(m => !m.loading),
        {
          id:      Date.now() + 2,
          role:    "assistant",
          error:   true,
          content: err.message,
          time:    now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  return { messages, loading, sendMessage, latestData };
}
