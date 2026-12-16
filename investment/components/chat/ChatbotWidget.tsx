"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content: "Hi! I can explain investing concepts in simple language. What would you like to learn about?",
  },
];

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messageEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messageEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    const nextMessages = [...messages, { role: "user" as const, content: question }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-20) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The assistant could not respond right now.");
      if (typeof result.reply !== "string" || !result.reply.trim()) throw new Error("The assistant returned an empty reply.");
      setMessages((current) => [...current, { role: "assistant", content: result.reply }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not contact the assistant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" aria-label="Investment Instructor AI assistant">
          <header className="chat-header">
            <div>
              <strong>Investment Instructor AI</strong>
              <span>Financial education, made simple</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                <span>{message.role === "user" ? "You" : "Instructor"}</span>
                <p>{message.content}</p>
              </div>
            ))}
            {loading && <p className="chat-loading" role="status">Thinking…</p>}
            {error && <p className="chat-error" role="alert">{error}</p>}
            <div ref={messageEnd} />
          </div>
          <form className="chat-form" onSubmit={submit}>
            <label htmlFor="chat-question" className="sr-only">Ask a financial education question</label>
            <input id="chat-question" maxLength={4000} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about investing…" disabled={loading} />
            <button className="primary-button" type="submit" disabled={loading || !input.trim()}>Send</button>
          </form>
          <p className="chat-disclaimer">Educational information only — not financial advice or a return guarantee.</p>
        </section>
      )}
      <button className="chat-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? "Close assistant" : "Ask the AI"}
      </button>
    </div>
  );
}
