/**
 * CHAT — ChatMessage
 * Renders a single conversation turn: user question or assistant response.
 * Delegates rich content rendering to AnalysisBlock.
 */

import React from "react";
import { Spinner } from "../ui";
import { AnalysisBlock } from "./AnalysisBlock";

function Avatar({ isUser }) {
  return (
    <div style={{
      width:        28,
      height:       28,
      borderRadius: isUser ? "8px 8px 2px 8px" : "8px 8px 8px 2px",
      background:   isUser ? "var(--cyan)" : "var(--card)",
      border:       isUser ? "none"         : "1px solid var(--b2)",
      display:      "flex",
      alignItems:   "center",
      justifyContent: "center",
      fontSize:     12,
      color:        isUser ? "var(--bg)" : "var(--cyan)",
      fontWeight:   800,
      flexShrink:   0,
      marginTop:    2,
    }}>
      {isUser ? "U" : "◎"}
    </div>
  );
}

export function ChatMessage({ msg }) {
  const isUser = msg.role === "user";

  return (
    <div
      className="fadeUp"
      style={{
        display:       "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        gap:           10,
        alignItems:    "flex-start",
      }}
    >
      <Avatar isUser={isUser} />

      <div style={{
        maxWidth:      "86%",
        display:       "flex",
        flexDirection: "column",
        gap:           4,
        alignItems:    isUser ? "flex-end" : "flex-start",
      }}>
        {/* Meta row */}
        <div style={{ color: "var(--t3)", fontSize: 10, fontFamily: "var(--mono)" }}>
          {isUser ? "you" : "agent"} · {msg.time}
        </div>

        {/* Bubble */}
        <div style={{
          background:   isUser ? "rgba(0,212,255,0.07)" : "var(--card)",
          border:       `1px solid ${isUser ? "rgba(0,212,255,0.2)" : "var(--b2)"}`,
          borderRadius: isUser ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
          padding:      "12px 16px",
        }}>
          {/* User message */}
          {isUser && (
            <p style={{ color: "var(--t1)", fontSize: 13, lineHeight: 1.6, margin: 0 }}>
              {msg.content}
            </p>
          )}

          {/* Loading state */}
          {!isUser && msg.loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "2px 0" }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 0.2, 0.4].map((d, i) => (
                  <div key={i} style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "var(--cyan)",
                    animation: `pulse 1.2s ${d}s ease-in-out infinite`,
                  }} />
                ))}
              </div>
              <span style={{ color: "var(--t3)", fontSize: 11, fontFamily: "var(--mono)" }}>
                fetching data…
              </span>
            </div>
          )}

          {/* Error state */}
          {!isUser && msg.error && (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ color: "var(--red)", fontSize: 16 }}>⚠</span>
              <p style={{ color: "var(--red)", fontSize: 13, margin: 0 }}>{msg.content}</p>
            </div>
          )}

          {/* Full analysis response */}
          {!isUser && !msg.loading && !msg.error && (
            <AnalysisBlock analysis={msg.analysis} timestamp={msg.timestamp} />
          )}
        </div>
      </div>
    </div>
  );
}
