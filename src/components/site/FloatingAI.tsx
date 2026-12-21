"use client";
// Chat de ventas (botón flotante "Habla con un vendedor" en todas las páginas).
// Usa /api/chat (respuestas en streaming).
import { useState, useRef, useEffect } from "react";
import { CONTACT } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { Close, ArrowUp } from "@/components/site/Icons";
import { LogoMark } from "@/components/site/Logo";
import type { Locale, Messages } from "@/lib/i18n";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function FloatingAI({ label, ui, locale }: { label: string; ui: Messages["ui"]; locale: Locale }) {
  const WELCOME: Message = { role: "assistant", content: ui.chat_bienvenida };
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  // Cualquier enlace a "#chat" (ej. "Tengo preguntas") abre este chat de ventas
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href="#chat"]');
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);

    const assistantMsg: Message = { role: "assistant", content: "" };
    setMessages([...next, assistantMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, locale }),
      });

      if (!res.ok) throw new Error("API error");

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = decoder.decode(value).split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6);
          if (data === "[DONE]") break;
          try {
            const { text } = JSON.parse(data);
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = {
                role: "assistant",
                content: updated[updated.length - 1].content + text,
              };
              return updated;
            });
          } catch {
            // ignore parse errors
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: ui.chat_error,
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  // Render message content with clickable links
  function renderContent(text: string) {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) =>
      urlRegex.test(part) ? (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all text-accent underline">
          {part}
        </a>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  }

  return (
    <>
      <div
        role="dialog"
        aria-label={label}
        className={`fixed bottom-[84px] right-[var(--gutter)] z-[55] flex w-[calc(100vw-2*var(--gutter))] max-w-[380px] flex-col overflow-hidden rounded-[var(--r-md)] bg-surface shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-[transform,opacity,visibility] duration-500 ease-[var(--ease)] md:bottom-[100px] ${open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"}`}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-bg"><LogoMark className="h-5 w-5" /></span>
          <p className="t-small flex-1 text-fg">{ui.chat_titulo}</p>
          <button type="button" onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-bg hover:text-fg" aria-label={ui.cerrar}>
            <Close />
          </button>
        </div>
        <div className="flex max-h-[min(360px,50vh)] flex-col gap-2 overflow-y-auto px-4 pb-4" data-lenis-prevent>
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`t-small max-w-[85%] rounded-[18px] px-4 py-2.5 ${msg.role === "user" ? "bg-light text-ink" : "bg-bg text-fg"}`}>
                {msg.content ? renderContent(msg.content) : <span className="inline-flex gap-1 text-muted"><span className="animate-pulse">•</span><span className="animate-pulse [animation-delay:150ms]">•</span><span className="animate-pulse [animation-delay:300ms]">•</span></span>}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div className="flex items-center gap-2 bg-bg/60 p-2">
          <label htmlFor="chat-input" className="sr-only">{ui.chat_placeholder}</label>
          <input
            id="chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={ui.chat_placeholder}
            disabled={loading}
            className="t-small h-10 flex-1 rounded-full bg-transparent px-3 text-fg placeholder:text-muted focus:outline-none disabled:opacity-50"
          />
          <button type="button" onClick={send} disabled={loading || !input.trim()} className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-ink transition-opacity disabled:opacity-30" aria-label={ui.chat_enviar}>
            <ArrowUp />
          </button>
        </div>
      </div>

      {/* "Habla con un vendedor": llama directo al número de ventas (el chat se abre con enlaces a #chat) */}
      <a
        href={`tel:${CONTACT.telephone.replace(/[^+\d]/g, "")}`}
        onClick={() => trackEvent("call_click", { locale, source: "floating" })}
        className="btn btn-dark fixed bottom-[24px] right-[var(--gutter)] z-[55] h-[44px] gap-2 pl-2 pr-4 text-fg shadow-[0_10px_40px_rgba(0,0,0,0.35)] md:bottom-[40px]"
      >
        <span className="relative grid h-8 w-8 place-items-center rounded-full bg-accent text-ink">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
        </span>
        <span className="hidden sm:inline">{label}</span>
        <span className="sr-only sm:hidden">{label}</span>
      </a>
    </>
  );
}
