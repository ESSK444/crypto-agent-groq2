/**
 * CHAT — ChatArea
 * The main center column: scrollable message history + input bar.
 * Receives all data via props — owns no state.
 */

import React, { useRef, useEffect } from "react";
import { Tag } from "../ui";
import { ChatMessage } from "./ChatMessage";
import { ChatInput }   from "./ChatInput";

function ChatTopBar() {
  return (
    <div style={{
      padding:         "12px 20px",
      borderBottom:    "1px solid var(--b1)",
      display:         "flex",
      alignItems:      "center",
      justifyContent:  "space-between",
      background:      "var(--bg2)",
      flexShrink:      0,
    }}>
      <div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>AI Market Analyst</div>
        <div style={{ color: "var(--t3)", fontSize: 10 }}>
          Powered by Claude · live data · structured analysis
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <Tag color="var(--cyan)">BTC</Tag>
        <Tag color="var(--blue)">XRP</Tag>
        <Tag color="var(--violet)">NDX</Tag>
      </div>
    </div>
  );
}

export function ChatArea({ messages, loading, input, setInput, onSend, inputRef }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div style={{
      flex:          1,
      display:       "flex",
      flexDirection: "column",
      overflow:      "hidden",
      background:    "var(--bg)",
    }}>
      <ChatTopBar />

      {/* Scrollable messages */}
      <div style={{
        flex:          1,
        overflowY:     "auto",
        padding:       "24px 20px",
        display:       "flex",
        flexDirection: "column",
        gap:           20,
      }}>
        {messages.map(msg => (
          <ChatMessage key={msg.id} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      <ChatInput
        
        value={input}
        onChange={setInput}
        onSend={onSend}
        loading={loading}
        inputRef={inputRef}
      />
    </div>
  );
}
