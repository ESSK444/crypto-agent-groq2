/**
 * ROOT — App
 * The application shell.
 * Responsibilities: mount layout panels, wire the useChat hook,
 * pass data slices down. No business logic lives here.
 */

import React, { useState, useRef } from "react";
import { useChat } from "./hooks/useChat";
import { Sidebar }     from "./components/layout/Sidebar";
import { RightPanel }  from "./components/layout/RightPanel";
import { ChatArea }    from "./components/chat/ChatArea";

export default function App() {
  const { messages, loading, sendMessage, latestData } = useChat();
  const [input, setInput]   = useState("");
  const inputRef            = useRef(null);

  // Wrap sendMessage so it also clears the input field
  function handleSend(text) {
    const trimmed = (text ?? input).trim();
    if (!trimmed) return;
    setInput("");
    sendMessage(trimmed);
    inputRef.current?.focus();
  }

  return (
    <div style={{
      height:     "100vh",
      display:    "flex",
      overflow:   "hidden",
      background: "var(--bg)",
      // Subtle noise texture for depth
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E")`,
    }}>
      <Sidebar    latestData={latestData} />

      <ChatArea
        messages={messages}
        loading={loading}
        input={input}
        setInput={setInput}
        onSend={handleSend}
        inputRef={inputRef}
      />

      <RightPanel latestData={latestData} />
    </div>
  );
}
