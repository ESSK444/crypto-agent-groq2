/**
 * DASHBOARD — Sparkline
 * Decorative SVG mini-chart for price cards.
 * Uses synthetic shape data — directional indicator only, not real OHLC.
 */

import React from "react";

const BULL_POINTS = [0.8, 0.6, 0.7, 0.5, 0.55, 0.4, 0.35, 0.3, 0.2, 0.1];
const BEAR_POINTS = [0.1, 0.2, 0.15, 0.35, 0.3, 0.45, 0.5, 0.6, 0.65, 0.8];

export function Sparkline({ positive = true, width = 72, height = 28 }) {
  const pts  = positive ? BULL_POINTS : BEAR_POINTS;
  const color = positive ? "#10d98c" : "#f43f5e";

  const polyPoints = pts
    .map((y, i) => `${(i / (pts.length - 1)) * width},${y * height}`)
    .join(" ");

  const gradId = `sg-${positive ? "bull" : "bear"}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible", display: "block" }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0"   />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${polyPoints} ${width},${height}`}
        fill={`url(#${gradId})`}
      />
      <polyline
        points={polyPoints}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
