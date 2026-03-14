/**
 * LAYOUT — RightPanel
 * Right column: live crypto news feed.
 */

import React from "react";
import { Dot } from "../ui";
import { NewsFeed } from "../dashboard/NewsFeed";

export function RightPanel({ latestData }) {
  const { news } = latestData;

  return (
    <aside style={{
      width:         280,
      flexShrink:    0,
      background:    "var(--panel)",
      borderLeft:    "1px solid var(--b1)",
      display:       "flex",
      flexDirection: "column",
      overflow:      "hidden",
    }}>
      {/* Header */}
      <div style={{
        padding:         "16px 18px",
        borderBottom:    "1px solid var(--b1)",
        display:         "flex",
        alignItems:      "center",
        justifyContent:  "space-between",
        flexShrink:      0,
      }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>News Feed</div>
          <div style={{ color: "var(--t3)", fontSize: 10 }}>Latest crypto headlines</div>
        </div>
        <Dot color="var(--gold)" pulse />
      </div>

      {/* Scrollable news list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px" }}>
        <NewsFeed news={news} />
      </div>

      {/* Footer */}
      <div style={{
        padding:   "10px 14px",
        borderTop: "1px solid var(--b1)",
        color:     "var(--t3)",
        fontSize:  10,
        fontFamily: "var(--mono)",
        flexShrink: 0,
      }}>
        Source: CoinGecko News · updates on query
      </div>
    </aside>
  );
}
