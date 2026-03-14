/**
 * DASHBOARD — NewsFeed
 * Renders a scrollable list of crypto news articles with source domain labels.
 */

import React, { useState } from "react";
import { Skeleton } from "../ui";

function NewsItem({ item, animDelay = 0 }) {
  const [hovered, setHovered] = useState(false);

  let hostname = null;
  try { hostname = new URL(item.url).hostname.replace("www.", ""); } catch {}

  return (
    <a
      href={item.url || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="fadeIn"
      style={{
        animationDelay: `${animDelay}ms`,
        display:        "block",
        textDecoration: "none",
        padding:        "10px 12px",
        borderRadius:   8,
        border:         `1px solid ${hovered ? "var(--b3)" : "var(--b1)"}`,
        background:     hovered ? "var(--card-hover)" : "var(--card)",
        transition:     "all 0.18s ease",
        cursor:         "pointer",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ color: "var(--t2)", fontSize: 12, lineHeight: 1.5 }}>
        {item.title}
      </div>
      {hostname && (
        <div style={{ marginTop: 5, color: "var(--t3)", fontSize: 10, display: "flex", alignItems: "center", gap: 3 }}>
          <span>↗</span>
          <span>{hostname}</span>
        </div>
      )}
    </a>
  );
}

export function NewsFeed({ news }) {
  if (!news || news.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} height={62} radius={8} />
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {news.map((item, i) => (
        <NewsItem key={i} item={item} animDelay={i * 40} />
      ))}
    </div>
  );
}
