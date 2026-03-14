/**
 * CHAT — NewsSignals
 * Renders scored news headlines with bullish/bearish/neutral impact badges.
 */

import React from "react";
import { IMPACT_CONFIG } from "../../constants";
import { SectionLabel } from "../ui";

function HeadlineRow({ headline, animDelay = 0 }) {
  const cfg   = IMPACT_CONFIG[headline.impact] || IMPACT_CONFIG.neutral;

  return (
    <div
      className="fadeIn"
      style={{
        animationDelay: `${animDelay}ms`,
        display:        "flex",
        gap:            9,
        alignItems:     "flex-start",
        padding:        "8px 0",
        borderBottom:   "1px solid var(--b1)",
      }}
    >
      <span style={{
        width: 18, height: 18, borderRadius: 4,
        background: cfg.color + "15",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, color: cfg.color, fontWeight: 700,
        flexShrink: 0, marginTop: 1,
      }}>
        {cfg.icon}
      </span>
      <span style={{ color: "var(--t2)", fontSize: 12, lineHeight: 1.5 }}>
        {headline.title}
      </span>
    </div>
  );
}

export function NewsSignals({ headlines }) {
  if (!headlines?.length) return null;

  return (
    <div style={{
      background: "var(--panel2)", borderRadius: 8,
      padding: "12px 14px", border: "1px solid var(--b1)",
    }}>
      <SectionLabel color="var(--gold)">News Signals</SectionLabel>
      {headlines.map((h, i) => (
        <HeadlineRow key={i} headline={h} animDelay={i * 50} />
      ))}
    </div>
  );
}
