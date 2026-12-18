"use client";

import { useState } from "react";
import { chat } from "@/content/site";

/** Placeholder for the live AI assistant demo (sample of the AI add-on). */
export function ChatDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="chat-btn"
        type="button"
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen((o) => !o)}
      >
        Ask about my services
      </button>
      <div className="chat-panel" id="chat-panel" hidden={!open}>
        <p className="chat-panel__msg">{chat.greeting}</p>
        <p className="chat-panel__note">{chat.placeholder}</p>
      </div>
    </>
  );
}
