"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { findAnswer } from "@/lib/assistant";
import { FALLBACK, GREETING, STARTER_CHIPS, type KnowledgeLink } from "@/lib/knowledge";
import { SCHOOL, whatsappLink } from "@/lib/school";

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: KnowledgeLink[];
  chips?: string[];
  whatsapp?: string; // visitor's question, for the WhatsApp hand-off
};

const linkClass =
  "inline-flex items-center rounded-full border border-[#02722E]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#02722E] transition hover:border-[#02722E] hover:bg-[#EAF7C2]";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: GREETING, chips: STARTER_CHIPS },
  ]);
  const nextId = useRef(1);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Gentle teaser bubble, shown once per visit
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("almumtaz-teaser") === "1"; } catch {}
    if (seen) return;
    const show = setTimeout(() => setTeaser(true), 4000);
    const hide = setTimeout(() => setTeaser(false), 14000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openChat = () => {
    setOpen(true);
    setTeaser(false);
    try { sessionStorage.setItem("almumtaz-teaser", "1"); } catch {}
  };

  const ask = useCallback((raw: string) => {
    const question = raw.trim();
    if (!question || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: question }]);
    setInput("");
    setTyping(true);

    const result = findAnswer(question);
    const delay = 450 + Math.min(question.length * 15, 600);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        result
          ? {
              id: nextId.current++,
              from: "bot",
              text: result.entry.answer,
              links: result.entry.links,
              chips: result.entry.chips,
            }
          : {
              id: nextId.current++,
              from: "bot",
              text: FALLBACK,
              chips: STARTER_CHIPS,
              whatsapp: question,
            },
      ]);
    }, delay);
  }, [typing]);

  const lastBotId = [...messages].reverse().find((m) => m.from === "bot")?.id;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Panel */}
      <section
        role="dialog"
        aria-label="Al-Mumtaz Academy assistant"
        aria-hidden={!open}
        className={`flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[#02722E]/15 bg-[#F4F8EC] shadow-2xl transition-all duration-300 ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
      >
        <header className="relative flex items-center gap-3 bg-gradient-to-r from-[#025624] to-[#02722E] px-4 py-3 text-[#F4F8EC]">
          <Image src="/logo.png" alt="" width={36} height={38} className="h-9 w-auto" />
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold leading-tight">Al-Mumtaz Assistant</p>
            <p className="flex items-center gap-1.5 text-xs text-[#EAF7C2]/90">
              <span className="h-2 w-2 rounded-full bg-[#7CFC9B]" /> Ask me anything about the school
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close assistant"
            className="rounded-full p-2 text-[#F4F8EC]/90 transition hover:bg-white/15"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4A526] to-transparent" />
        </header>

        <div ref={scroller} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"} animate-fade-up`}>
              <div
                className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.from === "user"
                    ? "rounded-br-sm bg-[#02722E] text-[#F4F8EC]"
                    : "rounded-bl-sm bg-white text-[#04150B] shadow-sm"
                }`}
              >
                {m.text}
              </div>

              {m.from === "bot" && (m.links || m.whatsapp) && (
                <div className="mt-2 flex max-w-[92%] flex-wrap gap-2">
                  {m.links?.map((l) =>
                    l.href.startsWith("http") ? (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkClass}>
                        {l.label} →
                      </Link>
                    )
                  )}
                  {m.whatsapp && (
                    <a
                      href={whatsappLink(`Assalamu alaikum, I have a question for Al-Mumtaz Academy:\n\n${m.whatsapp}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1fba58]"
                    >
                      Send my question on WhatsApp
                    </a>
                  )}
                </div>
              )}

              {m.from === "bot" && m.id === lastBotId && m.chips && !typing && (
                <div className="mt-2 flex max-w-[92%] flex-wrap gap-2">
                  {m.chips.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => ask(c)}
                      className="rounded-full border border-[#D4A526]/60 bg-[#D4A526]/10 px-3 py-1.5 text-xs font-medium text-[#04150B] transition hover:bg-[#D4A526]/25"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {typing && (
            <div className="flex items-start">
              <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm" aria-label="Assistant is typing">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-bounce rounded-full bg-[#02722E]/60"
                    style={{ animationDelay: `${i * 150}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); ask(input); }}
          className="border-t border-[#02722E]/10 bg-white p-3"
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={200}
              placeholder="Type your question..."
              aria-label="Type your question"
              className="min-w-0 flex-1 rounded-full border border-[#04150B]/15 px-4 py-2.5 text-sm focus:border-[#02722E] focus:outline-none focus:ring-2 focus:ring-[#02722E]/20"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send"
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#02722E] text-white transition hover:bg-[#025624] disabled:opacity-40"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-center text-[10px] text-[#04150B]/45">
            Automated assistant. Confirm fees and dates with the school: {SCHOOL.phone}
          </p>
        </form>
      </section>

      {/* Teaser */}
      {teaser && !open && (
        <button
          type="button"
          onClick={openChat}
          className="animate-fade-up max-w-[14rem] rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-left text-sm text-[#04150B] shadow-xl ring-1 ring-[#02722E]/15"
        >
          Assalamu alaikum 👋 Need help with admissions or directions?
        </button>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#02722E] to-[#025624] text-white shadow-[0_10px_30px_rgba(2,114,46,0.5)] ring-2 ring-[#D4A526] transition hover:scale-110"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#02722E]/40" />}
        <svg className="relative" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            <path d="M18 6 6 18M6 6l12 12" />
          ) : (
            <>
              <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.3A8.4 8.4 0 1 1 21 11.5Z" />
              <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
