/**
 * LAYOUT — Sidebar
 * Left panel: branding, live crypto price cards, and macro data.
 * Receives latestData from App and passes slices to dashboard components.
 */

import React from "react";
import { Dot } from "../ui";
import { PriceCard } from "../dashboard/PriceCard";
import { MacroCard }  from "../dashboard/MacroCard";

function Logo() {
  return (
    <div style={{
      padding:      "16px 18px",
      borderBottom: "1px solid var(--b1)",
      display:      "flex",
      alignItems:   "center",
      gap:          10,
      flexShrink:   0,
    }}>
      <div style={{
        width: 34, height: 34,
        background:    "linear-gradient(135deg, #f59e0b, #00d4ff)",
        borderRadius:  9,
        display:       "flex",
        alignItems:    "center",
        justifyContent: "center",
        fontSize:      17,
        fontWeight:    700,
        color:         "var(--bg)",
      }}>
        ◎
      </div>
      <div>
        <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.3px" }}>
          CryptoAgent
        </div>
        <div style={{ color: "var(--t3)", fontSize: 10, letterSpacing: 0.5 }}>
          AI Market Intelligence
        </div>
      </div>
    </div>
  );
}

function SidebarLabel({ children }) {
  return (
    <div style={{
      color:         "var(--t3)",
      fontSize:      10,
      fontWeight:    600,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      marginBottom:  10,
    }}>
      {children}
    </div>
  );
}

export function Sidebar({ latestData }) {
  const { prices, macro, fearGreed } = latestData;

  return (
    <aside style={{
      width:         260,
      flexShrink:    0,
      background:    "var(--panel)",
      borderRight:   "1px solid var(--b1)",
      display:       "flex",
      flexDirection: "column",
      overflow:      "hidden",
    }}>
      <Logo />

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px" }}>
        <SidebarLabel>Live Prices</SidebarLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          <PriceCard
            symbol="BTC"
            name="Bitcoin"
            data={prices?.bitcoin}
            accentColor="var(--gold)"
            animDelay={0}
          />
          <PriceCard
            symbol="XRP"
            name="Ripple"
            data={prices?.xrp}
            accentColor="var(--blue)"
            animDelay={80}
          />
        </div>

        <SidebarLabel>Macro</SidebarLabel>
        <MacroCard macro={macro} fearGreed={fearGreed} animDelay={160} />
      </div>

      {/* Status bar */}
      <div style={{
        padding:      "10px 14px",
        borderTop:    "1px solid var(--b1)",
        display:      "flex",
        alignItems:   "center",
        gap:          6,
        flexShrink:   0,
      }}>
        <Dot color="var(--green)" pulse />
        <span style={{ color: "var(--t3)", fontSize: 10, fontFamily: "var(--mono)" }}>
          Live · CoinGecko + Yahoo Finance
        </span>
      </div>
    </aside>
  );
}
