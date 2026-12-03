"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "./Logo";

// KEYS — the site's AI shopping assistant (Claude, via /api/assistant).
// Visitors can type or speak (browser speech recognition) and turn on spoken
// replies (browser text-to-speech). The only other contact method is email.

const SUPPORT_EMAIL = "officialkeyshub@gmail.com";
const BLUE = "#0067B8";
const BLUE_DARK = "#005A9E";
const STORAGE_KEY = "okh_assistant_chat";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING =
  "Hi, I'm KEYS, the Official Keys Hub AI assistant. Tell me what you need, by typing or with the mic, and I'll help you pick the right key.";

const STARTERS = [
  { icon: "fas fa-laptop", label: "Which Windows do I need?" },
  { icon: "fas fa-file-word", label: "Office 2024 or Microsoft 365?" },
  { icon: "fas fa-key", label: "How do I activate my key?" },
  { icon: "fas fa-shield-alt", label: "What if my key doesn't work?" },
];

// Minimal Markdown for replies: **bold** and [links](/path). Only on-site
// paths and our email are turned into links.
function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const href = m[2];
      if (href.startsWith("/")) {
        out.push(
          <Link key={m.index} href={href} className="font-semibold underline underline-offset-2" style={{ color: BLUE }}>
            {m[1]}
          </Link>,
        );
      } else if (href === `mailto:${SUPPORT_EMAIL}`) {
        out.push(<a key={m.index} href={href} className="font-semibold underline" style={{ color: BLUE }}>{m[1]}</a>);
      } else {
        out.push(m[1]);
      }
    } else {
      out.push(<strong key={m.index}>{m[3]}</strong>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Text for speech: drop link targets and Markdown symbols.
function speakable(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_#`>]/g, "").replace(/\s+/g, " ").trim();
}

type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;

function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<Recognition | null>(null);

  const pathname = usePathname();
  // Phones: on the homepage, wait until the visitor scrolls past the first section.
  const [pastHero, setPastHero] = useState(pathname !== "/");
  useEffect(() => {
    if (pathname !== "/") { setPastHero(true); return; }
    const check = () => {
      const mobile = window.matchMedia("(max-width: 639px)").matches;
      const hero = document.querySelector("[data-hero]") ?? document.querySelector("main section");
      const limit = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 600;
      setPastHero(!mobile || window.scrollY + window.innerHeight * 0.35 > limit);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [pathname]);
  const hiddenHere = pathname?.startsWith("/admin") ?? false;
  const launcherHidden = hiddenHere || (!open && !pastHero);
  // Product pages have a buy bar along the bottom on phones: sit above it.
  const raise = pathname?.startsWith("/products/") ? "bottom-24 lg:bottom-6" : "bottom-6";

  // Feature detection, restored chat, and the #ask-keys deep link.
  useEffect(() => {
    setCanListen(!!getRecognition());
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved) as Msg[]);
    } catch {
      // storage unavailable: start fresh
    }
    const check = () => window.location.hash === "#ask-keys" && setOpen(true);
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // ignore
    }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  // Stop talking and listening when the panel closes.
  useEffect(() => {
    if (!open) {
      recRef.current?.stop();
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  }, [open]);

  const speak = (text: string) => {
    if (!voiceOn || !canSpeak) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(speakable(text));
    u.lang = "en-US";
    u.rate = 1.02;
    synth.speak(u);
  };

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    let reply = `Sorry, I can't answer right now. Please email us at ${SUPPORT_EMAIL}.`;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json()) as { reply?: string };
      if (data.reply) reply = data.reply;
    } catch {
      // keep the fallback reply
    }
    setMessages((m) => [...m, { role: "assistant", content: reply }]);
    setBusy(false);
    speak(reply);
  };

  const toggleMic = () => {
    if (listening) { recRef.current?.stop(); return; }
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const said = Array.from(e.results).map((r) => r[0]?.transcript ?? "").join(" ").trim();
      if (said) {
        setVoiceOn(true); // they spoke, so answer out loud
        void send(said);
      }
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const shown: Msg[] = [{ role: "assistant", content: GREETING }, ...messages];

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="KEYS assistant"
          className={`fixed ${pathname?.startsWith("/products/") ? "bottom-40 lg:bottom-24" : "bottom-24"} right-4 sm:right-6 z-[9999] w-[calc(100vw-2rem)] max-w-[380px] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10 bg-white animate-agentIn`}
        >
          {/* Header */}
          <div className="text-white px-4 py-3.5 flex items-center gap-3" style={{ backgroundColor: BLUE_DARK }}>
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center">
                <LogoMark animated={false} className="h-8 w-10" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2" style={{ borderColor: BLUE_DARK }}></span>
            </div>
            <div className="flex-1">
              <h3 className="font-black text-base tracking-[0.18em] leading-tight">KEYS</h3>
              <p className="text-xs text-white/85">AI assistant · Official Keys Hub</p>
            </div>
            {canSpeak && (
              <button
                onClick={() => { if (voiceOn) window.speechSynthesis.cancel(); setVoiceOn((v) => !v); }}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label={voiceOn ? "Stop reading answers aloud" : "Read answers aloud"}
                aria-pressed={voiceOn}
                title={voiceOn ? "Voice on" : "Voice off"}
              >
                <i className={`fas ${voiceOn ? "fa-volume-up" : "fa-volume-mute"}`}></i>
              </button>
            )}
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              aria-label="Close assistant"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="px-4 py-4 space-y-3 h-[360px] max-h-[55vh] overflow-y-auto bg-slate-50" aria-live="polite">
            {shown.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center bg-white ring-1 ring-slate-200">
                    <LogoMark animated={false} className="h-5 w-6" />
                  </span>
                )}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    m.role === "user" ? "text-white rounded-br-md" : "bg-white text-slate-800 rounded-bl-md border border-slate-200 shadow-sm"
                  }`}
                  style={m.role === "user" ? { backgroundColor: BLUE } : undefined}
                >
                  {m.role === "assistant" ? renderInline(m.content) : m.content}
                </div>
              </div>
            ))}

            {messages.length === 0 && (
              <div className="ml-9 flex flex-wrap gap-1.5">
                {STARTERS.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => void send(s.label)}
                    className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-[#005A9E] hover:text-[#005A9E] rounded-full px-3 py-1.5 transition-colors"
                  >
                    <i className={`${s.icon} text-[11px]`} style={{ color: BLUE }}></i>
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {busy && (
              <div className="flex items-end gap-2">
                <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-white ring-1 ring-slate-200">
                  <LogoMark animated={false} className="h-5 w-6" />
                </span>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-typing"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-typing [animation-delay:150ms]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-typing [animation-delay:300ms]"></span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); void send(input); }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            {canListen && (
              <button
                type="button"
                onClick={toggleMic}
                className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center transition-colors ${
                  listening ? "bg-red-500 text-white animate-pulse" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
                aria-label={listening ? "Stop listening" : "Ask with your voice"}
                title={listening ? "Listening…" : "Speak your question"}
              >
                <i className={`fas ${listening ? "fa-stop" : "fa-microphone"}`}></i>
              </button>
            )}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder={listening ? "Listening…" : "Ask about any key…"}
              className="flex-1 min-w-0 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0067B8]/40"
              aria-label="Your question"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="w-10 h-10 flex-shrink-0 rounded-full text-white flex items-center justify-center disabled:opacity-40"
              style={{ backgroundColor: BLUE }}
              aria-label="Send"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
          <p className="px-3 pb-2.5 bg-white text-[11px] text-slate-500 text-center">
            AI answers can be wrong. Order help:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">{SUPPORT_EMAIL}</a>
          </p>
        </div>
      )}

      {/* Floating launcher */}
      <div className={`fixed ${raise} right-4 sm:right-6 z-[9998] flex items-center gap-3 transition-all duration-300 ${launcherHidden ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"}`}>
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-white text-slate-800 pl-3 pr-4 py-2 rounded-full font-semibold text-sm shadow-lg ring-1 ring-black/10 hover:ring-[#005A9E] transition"
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            Ask <span className="font-black tracking-wider" style={{ color: BLUE }}>KEYS</span>, our AI assistant
          </button>
        )}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`rounded-full w-14 h-14 flex items-center justify-center shadow-[0_10px_28px_-8px_rgba(2,40,80,0.45)] hover:shadow-xl transition-all duration-300 hover:scale-105 relative ring-1 ring-slate-200 ${open ? "text-white" : "bg-white"}`}
          style={open ? { backgroundColor: BLUE } : undefined}
          aria-label={open ? "Close KEYS assistant" : "Open KEYS assistant"}
        >
          {open ? <i className="fas fa-times text-xl"></i> : <LogoMark className="h-10 w-12" />}
          {!open && <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white"></span>}
        </button>
      </div>

      <style jsx>{`
        @keyframes agentIn {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-agentIn { animation: agentIn 0.25s ease-out; }
        @keyframes typing {
          0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-3px); }
        }
        .animate-typing { animation: typing 1s infinite; }
      `}</style>
    </>
  );
}
