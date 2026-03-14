/**
 * CHAT — ChatInput
 * Input bar with quick-prompt chips.
 * Owns no state — all controlled via props.
 */

import React from "react";
import { QUICK_PROMPTS } from "../../constants";
import { Spinner } from "../ui";

function QuickPrompt({ prompt, disabled, onSend }) {
  const [hovered, setHover] = React.useState(false);

  return (
    <button
      onClick={() => onSend(prompt.text)}
      disabled={disabled}
      style={{
        background:    hovered && !disabled ? "var(--cyan-dim)" : "var(--card)",
        border:        `1px solid ${hovered && !disabled ? "var(--cyan)" : "var(--b2)"}`,
        borderRadius:  6,
        padding:       "6px 12px",
        color:         hovered && !disabled ? "var(--cyan)" : "var(--t2)",
        fontSize:      11,
        fontFamily:    "var(--sans)",
        fontWeight:    500,
        cursor:        disabled ? "not-allowed" : "pointer",
        whiteSpace:    "nowrap",
        opacity:       disabled ? 0.4 : 1,
        transition:    "all 0.15s",
        display:       "flex",
        alignItems:    "center",
        gap:           5,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span style={{ fontSize: 10 }}>{prompt.icon}</span>
      {prompt.label}
    </button>
  );
}

export function ChatInput({ value, onChange, onSend, loading, inputRef }) {
  const handleKey = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend(value);
    }
  };

  const canSend = !loading && value.trim().length > 0;

  return (
    <div style={{ padding: "0 20px 16px", flexShrink: 0 }}>
      {/* Quick prompts */}
      <div style={{
        display: "flex", gap: 6, overflowX: "auto",
        paddingBottom: 10,
        // Hide scrollbar aesthetically
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}>
        {QUICK_PROMPTS.map(p => (
          <QuickPrompt key={p.label} prompt={p} disabled={loading} onSend={onSend} />
        ))}
      </div>

      {/* Input bar */}
      <InputBar
        value={value}
        onChange={onChange}
        onKeyDown={handleKey}
        onSend={() => onSend(value)}
        canSend={canSend}
        loading={loading}
        inputRef={inputRef}
      />
    </div>
  );
}

function InputBar({ value, onChange, onKeyDown, onSend, canSend, loading, inputRef }) {
  const [focused, setFocused] = React.useState(false);

  return (
    <div style={{
      display:      "flex",
      gap:          0,
      background:   "var(--card)",
      border:       `1px solid ${focused ? "var(--cyan)" : "var(--b2)"}`,
      borderRadius: 10,
      overflow:     "hidden",
      transition:   "border-color 0.2s",
    }}>
      <input
        ref={inputRef}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={loading}
        placeholder="Ask about BTC, XRP, Nasdaq, market outlook…"
        style={{
          flex:        1,
          background:  "transparent",
          border:      "none",
          outline:     "none",
          padding:     "13px 16px",
          color:       "var(--t1)",
          fontSize:    13,
          fontFamily:  "var(--sans)",
          caretColor:  "var(--cyan)",
        }}
      />
      <button
        onClick={onSend}
        disabled={!canSend}
        style={{
          background:   canSend ? "var(--cyan)" : "transparent",
          border:       "none",
          borderLeft:   "1px solid var(--b2)",
          padding:      "12px 20px",
          color:        canSend ? "var(--bg)" : "var(--t3)",
          fontFamily:   "var(--sans)",
          fontWeight:   700,
          fontSize:     12,
          letterSpacing: 0.8,
          cursor:       canSend ? "pointer" : "not-allowed",
          transition:   "all 0.15s",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "center",
          minWidth:     64,
        }}
      >
        {loading ? <Spinner size={15} /> : "SEND"}
      </button>
    </div>
  );
}
