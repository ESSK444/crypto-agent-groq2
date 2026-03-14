/**
 * CHAT — AnalysisBlock
 * Renders the full structured analysis payload inside a chat message bubble.
 * Composed from smaller focused components.
 */

import React from "react";
import { fmt } from "../../lib/formatters";
import { SectionLabel } from "../ui";
import { VerdictBadge }    from "./VerdictBadge";
import { NewsSignals }     from "./NewsSignals";
import { SentimentPanel }  from "../dashboard/SentimentPanel";

function SummaryFlash({ text }) {
  if (!text) return null;
  return (
    <div style={{
      padding:    "10px 14px",
      borderRadius: 8,
      background: "rgba(0,212,255,0.04)",
      border:     "1px solid rgba(0,212,255,0.15)",
      display:    "flex", gap: 10, alignItems: "flex-start",
    }}>
      <span style={{ color: "var(--cyan)", fontSize: 14, lineHeight: 1 }}>⚡</span>
      <p style={{ color: "var(--t1)", fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}>
        {text}
      </p>
    </div>
  );
}

function TextSection({ label, color, text }) {
  if (!text) return null;
  return (
    <div style={{
      background:  "var(--panel2)", borderRadius: 8,
      padding:     "12px 14px",
      border:      "1px solid var(--b1)",
      borderLeft:  `3px solid ${color}`,
    }}>
      <SectionLabel color={color}>{label}</SectionLabel>
      <p style={{ color: "var(--t2)", fontSize: 13, lineHeight: 1.7 }}>{text}</p>
    </div>
  );
}

function KeyLevels({ levels }) {
  if (!levels) return null;
  const pairs = [
    { sym: "BTC", val: levels.btc, color: "var(--gold)"   },
    { sym: "XRP", val: levels.xrp, color: "var(--blue)" },
  ].filter(p => p.val);

  if (!pairs.length) return null;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {pairs.map(({ sym, val, color }) => (
        <div key={sym} style={{
          background: "var(--panel2)", borderRadius: 8,
          padding: "10px 12px", border: "1px solid var(--b1)",
        }}>
          <div style={{
            color, fontSize: 9, fontWeight: 600,
            letterSpacing: 1, fontFamily: "var(--mono)", marginBottom: 4,
          }}>
            {sym} WATCH
          </div>
          <p style={{ color: "var(--t2)", fontSize: 11, lineHeight: 1.5 }}>{val}</p>
        </div>
      ))}
    </div>
  );
}

export function AnalysisBlock({ analysis, timestamp }) {
  if (!analysis) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <VerdictBadge classification={analysis.classification} />
      <SummaryFlash text={analysis.summary} />
      <SentimentPanel sentiment={analysis.sentiment} />
      <NewsSignals headlines={analysis.sentiment?.news?.headlines} />
      <TextSection label="Market Overview" color="var(--blue)"   text={analysis.market_overview} />
      <TextSection label="Market Impact"   color="var(--violet)" text={analysis.market_impact}   />
      <KeyLevels levels={analysis.key_levels} />

      {timestamp && (
        <div style={{ color: "var(--t4)", fontSize: 10, fontFamily: "var(--mono)", textAlign: "right" }}>
          fetched {fmt.time(timestamp)}
        </div>
      )}
    </div>
  );
}
