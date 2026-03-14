/**
 * FRONTEND — Formatters
 * Pure functions for formatting numbers, prices, dates, and percentages.
 * No side-effects, no dependencies.
 */

export const fmt = {
  /** Format a dollar price value. */
  price: n => {
    if (n == null || isNaN(n)) return "—";
    if (n >= 1000) return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return "$" + Number(n).toFixed(4);
  },

  /** Format a market capitalisation value (T/B/M suffix). */
  mcap: n => {
    if (n == null || isNaN(n)) return "—";
    if (n >= 1e12) return "$" + (n / 1e12).toFixed(2) + "T";
    if (n >= 1e9)  return "$" + (n / 1e9).toFixed(1)  + "B";
    return "$" + (n / 1e6).toFixed(0) + "M";
  },

  /** Format a volume value (B/M suffix). */
  vol: n => {
    if (n == null || isNaN(n)) return "—";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    return "$" + (n / 1e6).toFixed(0) + "M";
  },

  /** Format a percentage value with sign. */
  pct: n => {
    const v = parseFloat(n);
    if (isNaN(v)) return "—";
    return (v >= 0 ? "+" : "") + v.toFixed(2) + "%";
  },

  /** Format a timestamp as HH:MM. */
  time: d => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),

  /** Format a percentage change with directional arrow. */
  change: n => {
    const v = parseFloat(n);
    if (isNaN(v)) return { label: "—", positive: null };
    return {
      label:    (v >= 0 ? "▲" : "▼") + " " + Math.abs(v).toFixed(2) + "%",
      positive: v >= 0,
    };
  },
};
