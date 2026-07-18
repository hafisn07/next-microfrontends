"use client";

import { useState, type CSSProperties } from "react";

// An interactive widget OWNED by the store zone. The host embeds it via
// <iframe src=".../widget">; inside the frame it's a real hydrated React app,
// so the buttons genuinely work and the state lives in the store's code.
export default function WidgetPage() {
  const [count, setCount] = useState(0);
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 16,
        background: "#0b1220",
        color: "#e7ecf5",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{ fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", opacity: 0.6 }}
        >
          Interactive · store zone
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            fontFamily: "ui-monospace, monospace",
            margin: "12px 0",
          }}
        >
          {count}
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button onClick={() => setCount((c) => c - 1)} style={btn} aria-label="decrement">
            −
          </button>
          <button onClick={() => setCount(0)} style={btn}>
            reset
          </button>
          <button onClick={() => setCount((c) => c + 1)} style={btn} aria-label="increment">
            +
          </button>
        </div>
      </div>
    </main>
  );
}

const btn: CSSProperties = {
  height: 40,
  minWidth: 40,
  padding: "0 14px",
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(255,255,255,0.05)",
  color: "#e7ecf5",
  fontSize: 16,
  cursor: "pointer",
};
