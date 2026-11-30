import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { ASSISTANT_MODEL, SUPPORT_EMAIL, systemPrompt } from "../../lib/assistant";

// The KEYS assistant: the browser sends the conversation, Claude answers using
// the store's live catalog and policies (app/lib/assistant.ts).
// Needs ANTHROPIC_API_KEY in Vercel's environment variables; without it the
// widget tells visitors to email instead.

const ALLOWED_HOSTS = /^(www\.)?officialkeyshub\.com$|^officialkeyshub[a-z0-9-]*\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;
const MAX_TURNS = 12;
const MAX_CHARS = 1000;
const FALLBACK = `Sorry, I can't answer right now. Please email us at ${SUPPORT_EMAIL} and the team will help.`;

// Best-effort per-visitor limit (per server instance): 20 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 20;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function fromOurSite(req: Request): boolean {
  const origin = req.headers.get("origin") ?? req.headers.get("referer");
  if (!origin) return false;
  try {
    return ALLOWED_HOSTS.test(new URL(origin).hostname);
  } catch {
    return false;
  }
}

// Keep only well-formed, alternating turns that start with the visitor.
function cleanMessages(input: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  if (!Array.isArray(input)) return null;
  const turns = input
    .filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim() !== "",
    )
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);
  while (turns.length && turns[0].role !== "user") turns.shift();
  const out: Anthropic.Beta.BetaMessageParam[] = [];
  for (const t of turns) {
    const last = out[out.length - 1];
    if (last && last.role === t.role) last.content = `${last.content}\n\n${t.content}`;
    else out.push({ ...t });
  }
  return out.length && out[out.length - 1].role === "user" ? out : null;
}

let client: Anthropic | null = null;

export async function POST(req: Request) {
  if (!fromOurSite(req)) return NextResponse.json({ reply: FALLBACK }, { status: 403 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { reply: `You've sent a lot of messages. Please wait a few minutes, or email ${SUPPORT_EMAIL}.` },
      { status: 429 },
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: FALLBACK }, { status: 400 });
  }
  const messages = cleanMessages(body.messages);
  if (!messages) return NextResponse.json({ reply: FALLBACK }, { status: 400 });

  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ reply: FALLBACK, offline: true }, { status: 503 });
  client ??= new Anthropic({ timeout: 30_000, maxRetries: 1 });

  try {
    const res = await client.beta.messages.create({
      model: ASSISTANT_MODEL,
      max_tokens: 4000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [{ type: "text", text: systemPrompt(), cache_control: { type: "ephemeral" } }],
      messages,
    });

    if (res.stop_reason === "refusal") {
      return NextResponse.json({ reply: `I can't help with that here. For anything about your order, email ${SUPPORT_EMAIL}.` });
    }
    const reply = res.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
    return NextResponse.json({ reply: reply || FALLBACK });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ reply: `I'm very busy right now. Please try again in a minute, or email ${SUPPORT_EMAIL}.` }, { status: 503 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`Assistant API error ${error.status}: ${error.message}`);
    } else {
      console.error("Assistant error", error);
    }
    return NextResponse.json({ reply: FALLBACK }, { status: 502 });
  }
}
