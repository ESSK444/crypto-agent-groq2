/**
 * DASHBOARD — PriceCard
 * Displays a single crypto asset's live price, 24h change, volume, and market cap.
 */

import React, { useState } from "react";
import { fmt } from "../../lib/formatters";
import { GlowStrip, Skeleton } from "../ui";
import { Sparkline } from "./Sparkline";

export function PriceCard({ symbol, name, data, accentColor, animDelay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const change = fmt.change(data?.change24h);

  return (
    <div
      className="fadeUp"
      style={{
        animationDelay:  `${animDelay}ms`,
        background:      hovered ? "var(--card-hover)" : "var(--card)",
        border:          `1px solid ${hovered ? accentColor + "55" : "var(--b2)"}`,
        borderRadius:    10,
        padding:         "14px 16px",
        position:        "relative",
        overflow:        "hidden",
        transition:      "background 0.2s, border-color 0.2s",
        cursor:          "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <GlowStrip color={accentColor} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        {/* Left: labels + price */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
            <span style={{
              fontFamily: "var(--mono)", fontSize: 11, fontWeight: 600,
              color: accentColor, letterSpacing: 1,
            }}>
              {symbol}
            </span>
            <span style={{ color: "var(--t3)", fontSize: 10 }}>{name}</span>
          </div>

          {data ? (
            <div style={{ fontWeight: 700, fontSize: 22, color: "var(--t1)", letterSpacing: "-0.5px" }}>
              {fmt.price(data.price)}
            </div>
          ) : (
            <Skeleton width={110} height={22} />
          )}

          <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 8 }}>
            {data ? (
              <>
                <span style={{
                  color:      change.positive === null ? "var(--t3)"
                            : change.positive ? "var(--green)" : "var(--red)",
                  fontSize:   12,
                  fontWeight: 600,
                  fontFamily: "var(--mono)",
                }}>
                  {change.label}
                </span>
                <span style={{ color: "var(--t3)", fontSize: 10 }}>24h</span>
              </>
            ) : (
              <Skeleton width={60} height={14} />
            )}
          </div>
        </div>

        {/* Right: sparkline + volume */}
        <div style={{ textAlign: "right" }}>
          <Sparkline positive={change.positive !== false} />
          <div style={{ marginTop: 5, color: "var(--t3)", fontSize: 10 }}>
            {data ? fmt.vol(data.volume24h) : "—"}
          </div>
        </div>
      </div>

      {/* Footer row */}
      <div style={{ borderTop: "1px solid var(--b1)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: "var(--t4)", fontSize: 9, letterSpacing: 0.5, marginBottom: 2 }}>MKT CAP</div>
          <div style={{ color: "var(--t2)", fontSize: 11, fontFamily: "var(--mono)" }}>
            {data ? fmt.mcap(data.marketCap) : <Skeleton width={50} height={12} />}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "var(--t4)", fontSize: 9, letterSpacing: 0.5, marginBottom: 2 }}>VOLUME</div>
          <div style={{ color: "var(--t2)", fontSize: 11, fontFamily: "var(--mono)" }}>
            {data ? fmt.vol(data.volume24h) : <Skeleton width={50} height={12} />}
          </div>
        </div>
      </div>
    </div>
  );
}
