"use client";
import { useState } from "react";

type Message = { role: "user" | "assistant"; text: string };

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const message = text.trim();
    if (!message || busy) return;

    setText("");
    setBusy(true);
    setMessages((old) => [...old, { role: "user", text: message }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const data = await response.json();
      setMessages((old) => [...old, { role: "assistant", text: data.reply }]);
    } catch {
      setMessages((old) => [
        ...old,
        { role: "assistant", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Karachi Gadgets support</h1>
      {messages.map((m, i) => (
        <p key={i}>
          <b>{m.role === "user" ? "You" : "Assistant"}:</b> {m.text}
        </p>
      ))}
      {busy && <p>Thinking...</p>}
      <form onSubmit={send}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Your message"
        />
        <button disabled={busy}>Send</button>
      </form>
    </main>
  );
}
