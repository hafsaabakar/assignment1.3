
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [conversationId, setConversationId] = useState<string>();

  function addToReply(more: string) {
    setMessages((old) => {
      const last = old[old.length - 1];

      if (!last || last.role !== "assistant") return old;

      return [
        ...old.slice(0, -1),
        { ...last, text: last.text + more },
      ];
    });
  }

  function newChat() {
    if (busy) return;
    setMessages([]);
    setText("");
    setConversationId(undefined);
  }

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = text.trim();
    if (!message || busy) return;

    setText("");
    setBusy(true);

    setMessages((old) => [
      ...old,
      { role: "user", text: message },
      { role: "assistant", text: "" },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, conversationId }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Request failed");
      }

      const reader = response.body
        .pipeThrough(new TextDecoderStream())
        .getReader();

      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += value;
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;

          const part = JSON.parse(line);

          if (part.type === "text") addToReply(part.text);
          if (part.type === "error") addToReply(part.message);

          if (part.type === "done") {
            setConversationId(part.conversationId);
          }
        }
      }

      if (buffer.trim()) {
        const part = JSON.parse(buffer);

        if (part.type === "text") addToReply(part.text);
        if (part.type === "error") addToReply(part.message);

        if (part.type === "done") {
          setConversationId(part.conversationId);
        }
      }
    } catch {
      addToReply("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Karachi Gadgets Support</h1>

      <button type="button" onClick={newChat} disabled={busy}>
        New Chat
      </button>

      {messages.map((m, i) => (
        <p key={i}>
          <b>{m.role === "user" ? "You" : "Assistant"}:</b>{" "}
          {m.text || "..."}
        </p>
      ))}

      {busy && <p>Thinking...</p>}

      <form onSubmit={send}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Your message"
        />

        <button type="submit" disabled={busy || !text.trim()}>
          Send
        </button>
      </form>
    </main>
  );
}
