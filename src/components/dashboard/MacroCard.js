/**
 * DASHBOARD — MacroCard
 * Displays QQQ (Nasdaq-100) and SPY (S&P 500) with a Fear & Greed gauge.
 */

import React from "react";
import { fmt } from "../../lib/formatters";
import { GlowStrip, Skeleton } from "../ui";

function fgColor(value) {
  if (value == null) return "var(--t3)";
  if (value >= 75) return "#f43f5e";
  if (value >= 55) return "#fbbf24";
  if (value >= 45) return "var(--t2)";
  if (value >= 25) return "#fb923c";
  return "#10d98c";
}

function EquityTile({ symbol, data }) {
  const change = fmt.change(data?.change24h);
  return (
    <div style={{
      background: "var(--panel2)", borderRadius: 6,
      padding: "8px 10px", border: "1px solid var(--b1)",
    }}>
      <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--blue)", letterSpacing: 0.8, marginBottom: 4 }}>
        {symbol}
      </div>
      {data ? (
        <>
          <div style={{ fontWeight: 700, fontSize: 14, color: "var(--t1)" }}>${data.price}</div>
          <div style={{
            fontSize: 11, fontFamily: "var(--mono)", marginTop: 2,
            color: change.positive ? "var(--green)" : "var(--red)",
          }}>
            {change.label}
          </div>
        </>
      ) : (
        <>
          <Skeleton width={60} height={16} />
          <div style={{ marginTop: 4 }}><Skeleton width={45} height={12} /></div>
        </>
      )}
    </div>
  );
}

export function MacroCard({ macro, fearGreed, animDelay = 0 }) {
  const fg      = fearGreed;
  const fgVal   = fg?.value ?? null;
  const fgClr   = fgColor(fgVal);
  const gaugePos = fgVal != null ? Math.min(98, Math.max(2, fgVal)) : 50;

  return (
    <div
      className="fadeUp"
      style={{
        animationDelay: `${animDelay}ms`,
        background: "var(--card)", border: "1px solid var(--b2)",
        borderRadius: 10, padding: "14px 16px",
        position: "relative", overflow: "hidden",
      }}
    >
      <GlowStrip color="var(--blue)" />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--blue)", letterSpacing: 1, fontWeight: 600 }}>
          MACRO
        </span>
        {fg ? (
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <span style={{ color: "var(--t3)", fontSize: 9 }}>F&G</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 700, color: fgClr }}>
              {fg.value}
            </span>
            <span style={{ color: fgClr, fontSize: 9, fontWeight: 600 }}>{fg.label}</span>
          </div>
        ) : (
          <Skeleton width={80} height={12} />
        )}
      </div>

      {/* Fear & Greed gauge */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ height: 5, background: "linear-gradient(90deg,#10d98c,#fbbf24,#f43f5e)", borderRadius: 3, position: "relative" }}>
          <div style={{
            position: "absolute",
            left:     `calc(${gaugePos}% - 5px)`,
            top:      -3,
            width:    11, height: 11,
            borderRadius: "50%",
            background:   fgClr,
            border:       "2px solid var(--card)",
            boxShadow:    `0 0 8px ${fgClr}`,
            transition:   "left 1s cubic-bezier(0.23,1,0.32,1)",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
          <span style={{ color: "var(--t4)", fontSize: 9 }}>FEAR</span>
          <span style={{ color: "var(--t4)", fontSize: 9 }}>GREED</span>
        </div>
      </div>

      {/* Equity tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <EquityTile symbol="QQQ" data={macro?.QQQ} />
        <EquityTile symbol="SPY" data={macro?.SPY} />
      </div>
    </div>
  );
}
