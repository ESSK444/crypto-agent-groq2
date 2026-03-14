/**
 * DASHBOARD — SentimentPanel
 * Displays multi-dimension sentiment bars for a single analysis response.
 */

import React from "react";
import { Divider, Tag, SectionLabel } from "../ui";

function SentBar({ label, score }) {
  const pct     = Math.round(((score + 5) / 10) * 100);
  const clamped = Math.max(2, Math.min(98, pct));
  const color   = score > 0 ? "var(--green)" : score < 0 ? "var(--red)" : "var(--yellow)";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{
        width: 46, fontSize: 10, color: "var(--t3)",
        letterSpacing: 0.5, fontFamily: "var(--mono)", flexShrink: 0,
      }}>
        {label}
      </span>

      <div style={{ flex: 1, height: 3, background: "var(--b2)", borderRadius: 2, position: "relative" }}>
        <div style={{
          height: "100%", width: `${clamped}%`,
          background: color, borderRadius: 2,
          boxShadow: `0 0 6px ${color}`,
          transition: "width 0.8s cubic-bezier(0.23,1,0.32,1)",
        }} />
        {/* Zero midpoint marker */}
        <div style={{
          position: "absolute", left: "50%", top: -2,
          width: 1, height: 7, background: "var(--b3)",
        }} />
      </div>

      <span style={{
        width: 22, fontFamily: "var(--mono)", fontSize: 10,
        color, textAlign: "right", fontWeight: 600,
      }}>
        {score > 0 ? "+" : ""}{score}
      </span>
    </div>
  );
}

export function SentimentPanel({ sentiment }) {
  if (!sentiment) return null;

  const { crypto, nasdaq, news, overall_score } = sentiment;

  return (
    <div style={{
      background: "var(--panel2)", borderRadius: 8,
      padding: "12px 14px", border: "1px solid var(--b1)",
    }}>
      <SectionLabel color="var(--cyan)">Sentiment</SectionLabel>

      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        <SentBar label="CRYPTO"  score={crypto?.score  ?? 0} />
        <SentBar label="NASDAQ"  score={nasdaq?.score  ?? 0} />
        <SentBar label="NEWS"    score={news?.score    ?? 0} />
        <Divider my={4} />
        <SentBar label="TOTAL"   score={overall_score  ?? 0} />
      </div>

      {/* Driver tags */}
      {crypto?.drivers?.length > 0 && (
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 5 }}>
          {crypto.drivers.map((d, i) => (
            <Tag key={i} color="var(--t2)" bg="var(--b2)">{d}</Tag>
          ))}
        </div>
      )}

      {/* Correlation note */}
      {nasdaq?.correlation && (
        <p style={{
          color: "var(--t3)", fontSize: 11, lineHeight: 1.5,
          marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--b1)",
        }}>
          {nasdaq.correlation}
        </p>
      )}
    </div>
  );
}
