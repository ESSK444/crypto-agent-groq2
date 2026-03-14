/**
 * FRONTEND — Shared UI Primitives
 * Atomic, stateless, dependency-free components reused across the app.
 */

import React from "react";

export const Divider = ({ my = 12 }) => (
  <div style={{ borderTop: "1px solid var(--b1)", margin: `${my}px 0` }} />
);

export const Tag = ({ children, color = "var(--cyan)", bg = "var(--cyan-dim)" }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 3,
    padding: "2px 7px", borderRadius: 3,
    fontSize: 10, fontWeight: 600, letterSpacing: 0.8,
    color, background: bg, border: `1px solid ${color}22`,
  }}>
    {children}
  </span>
);

export const Dot = ({ color = "var(--green)", pulse = false }) => (
  <span style={{
    display: "inline-block", width: 6, height: 6,
    borderRadius: "50%", background: color, flexShrink: 0,
    ...(pulse ? { animation: "pulse 2s ease-in-out infinite" } : {}),
  }} />
);

export const Spinner = ({ size = 16 }) => (
  <div style={{
    width: size, height: size,
    border: "2px solid var(--b3)",
    borderTopColor: "var(--cyan)",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    flexShrink: 0,
  }} />
);

export const Skeleton = ({ width = "100%", height = 16, radius = 4 }) => (
  <div className="skeleton" style={{ width, height, borderRadius: radius }} />
);

export const SectionLabel = ({ children, color = "var(--cyan)" }) => (
  <div style={{
    color, fontSize: 10, fontWeight: 600,
    letterSpacing: 1.5, textTransform: "uppercase",
    marginBottom: 8,
  }}>
    {children}
  </div>
);

export const Card = ({ children, style = {}, onMouseEnter, onMouseLeave }) => (
  <div
    style={{
      background: "var(--card)",
      border: "1px solid var(--b2)",
      borderRadius: 10,
      padding: "14px 16px",
      ...style,
    }}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  >
    {children}
  </div>
);

/** Glowing accent strip at the top of a card. */
export const GlowStrip = ({ color }) => (
  <div style={{
    position: "absolute", top: 0, left: 0, right: 0, height: 2,
    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
    opacity: 0.7,
  }} />
);
