/**
 * CHAT — VerdictBadge
 * Renders the top-level bull/bear classification with colour-coded glow.
 */

import React from "react";
import { VERDICT_CONFIG, CONFIDENCE_COLORS } from "../../constants";
import { Tag } from "../ui";

export function VerdictBadge({ classification }) {
  if (!classification) return null;

  const verdict = classification.verdict || "NEUTRAL";
  const cfg     = VERDICT_CONFIG[verdict] || VERDICT_CONFIG["NEUTRAL"];
  const conf    = classification.confidence || "MEDIUM";
  const confClr = CONFIDENCE_COLORS[conf]   || CONFIDENCE_COLORS.MEDIUM;

  return (
    <div style={{
      background:   cfg.bg,
      border:       `1px solid ${cfg.color}33`,
      borderRadius: 10,
      padding:      "14px 16px",
      boxShadow:    cfg.glow,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20, color: cfg.color }}>{cfg.icon}</span>
          <span style={{
            fontWeight: 800, fontSize: 18,
            color: cfg.color, letterSpacing: "0.5px",
          }}>
            {verdict}
          </span>
        </div>
        <Tag color={confClr} bg={confClr + "15"}>{conf}</Tag>
      </div>

      {classification.reasoning && (
        <p style={{
          color: "var(--t2)", fontSize: 12, lineHeight: 1.6,
          marginTop: 8, paddingTop: 8,
          borderTop: `1px solid ${cfg.color}22`,
        }}>
          {classification.reasoning}
        </p>
      )}
    </div>
  );
}
