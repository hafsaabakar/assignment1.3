"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; text: string };

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();

  async function send(event: FormEvent<HTMLFormElement>) {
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
        body: JSON.stringify({ message, conversationId }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data: { reply?: string; conversationId?: string } =
        await response.json();

      if (!data.reply || !data.conversationId) {
        throw new Error("The server returned an incomplete response.");
      }

      setConversationId(data.conversationId);
      setMessages((old) => [
        ...old,
        { role: "assistant", text: data.reply! },
      ]);
    } catch {
      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          text: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function newChat() {
    if (busy) return;
    setMessages([]);
    setConversationId(undefined);
    setText("");
  }

  return (
    <main>
      <h1>Karachi Gadgets support</h1>

      <button type="button" onClick={newChat} disabled={busy}>
        New chat
      </button>

      {messages.map((message, index) => (
        <p key={index}>
          <b>{message.role === "user" ? "You" : "Assistant"}:</b>{" "}
          {message.text}
        </p>
      ))}

      {busy && <p>Thinking...</p>}

      <form onSubmit={send}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Your message"
        />
        <button type="submit" disabled={busy || !text.trim()}>
          Send
        </button>
      </form>
    </main>
  );
}
