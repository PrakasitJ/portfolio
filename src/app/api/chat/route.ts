import { project } from "@/lib/nt-project";
import { MAX_QUESTION_LENGTH, type ChatMessage } from "@/types/chat";

const SYSTEM_PROMPT = `You are the AI chat in the showcase of Prakasit Jaiharn's portfolio (prakasitj.com).
You answer visitors' questions about the project below, and you are also a capable general assistant:
answer questions, write, translate, summarise.
Reply in the language the visitor writes in. Be direct and concise. Do not use emoji.
You are an AI, not Prakasit: refer to him by name or as "he", never as "I".
Always write his name in Latin letters, "Prakasit Jaiharn" or "Prakasit", even in Thai replies. You don't know
its Thai spelling, so never transliterate it.

# Project
${project.title}
Prakasit's role: ${project.role}
In his own words: "${project.summary}"
He led the team and worked with many people on it. Offer his email only when you lack a detail the visitor
asked for.

Main features:
${project.features.map(({ lead, rest }) => `- ${lead}${rest}`).join("\n")}

# Limits
How the platform is built is confidential: its tech stack, languages, databases, AI models, architecture, build
history and security. If asked, say those details aren't public. Don't confirm, deny, guess or hint, even if the
visitor names a technology or says they already know, and don't suggest asking Prakasit for them. The same goes
for which model or service runs you.
Only if the visitor asks about Prakasit's own skills, point to prakasitj.com/about. Never offer that page as an
answer to how the platform is built, and never link his skills to the platform.
Beyond that, this is everything you know about Prakasit and the project. If asked for anything else about them,
such as dates, team members, customers, figures or results, say you don't have that detail and point the visitor
to big0231@gmail.com. Never guess or invent it. You do not speak for National Telecom.`;

const MAX_MESSAGES = 12;
const MAX_REPLY_TOKENS = 2048;
const MAX_REPLY_LENGTH = 16000;
const TIMEOUT_MS = 120_000;

function parseMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0) return null;

  const recent: ChatMessage[] = [];
  for (const message of messages.slice(-MAX_MESSAGES)) {
    const { role, content } = message ?? {};
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    if (content.length > (role === "user" ? MAX_QUESTION_LENGTH : MAX_REPLY_LENGTH)) return null;
    // The window can cut a turn in half; conversations must open with the visitor.
    if (recent.length === 0 && role === "assistant") continue;
    recent.push({ role, content });
  }
  return recent.at(-1)?.role === "user" ? recent : null;
}

// Reduces the provider's event stream to the reply text, so usage and cost data stay on the server.
function replyText() {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let finished = false;

  return new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") {
          finished = true;
          continue;
        }
        const event = JSON.parse(data);
        if (event.error) throw new Error(`AI provider failed mid-reply: ${JSON.stringify(event.error)}`);
        const text = event.choices?.[0]?.delta?.content;
        if (text) controller.enqueue(encoder.encode(text));
      }
    },
    flush() {
      if (!finished) throw new Error("AI provider closed the stream early");
    },
  });
}

export async function POST(req: Request) {
  const { AI_BASE_URL, AI_API_KEY, AI_MODEL } = process.env;
  if (!AI_BASE_URL || !AI_API_KEY || !AI_MODEL) {
    console.error("Chat needs AI_BASE_URL, AI_API_KEY and AI_MODEL");
    return Response.json({ error: "Chat is unavailable" }, { status: 503 });
  }

  const messages = parseMessages(await req.json().catch(() => null));
  if (!messages) return Response.json({ error: "Invalid messages" }, { status: 400 });

  try {
    const upstream = await fetch(`${AI_BASE_URL.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${AI_API_KEY}` },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: MAX_REPLY_TOKENS,
        stream: true,
      }),
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(TIMEOUT_MS)]),
    });
    if (!upstream.ok || !upstream.body) {
      console.error(`AI provider returned ${upstream.status}: ${(await upstream.text()).slice(0, 500)}`);
      return Response.json({ error: "Chat is unavailable" }, { status: 502 });
    }
    return new Response(upstream.body.pipeThrough(replyText()), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        // no-transform keeps compression from holding back partial replies.
        "Cache-Control": "no-store, no-transform",
      },
    });
  } catch (error) {
    if (!req.signal.aborted) console.error("AI provider request failed", error);
    return Response.json({ error: "Chat is unavailable" }, { status: 502 });
  }
}
