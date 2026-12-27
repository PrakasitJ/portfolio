"use client";

import { ArrowUpIcon, SquareIcon } from "lucide-react";
import * as React from "react";
import { Markdown } from "@/components/chat/markdown";
import { Waypoint } from "@/components/space/waypoint";
import { cn } from "@/lib/utils";
import { MAX_QUESTION_LENGTH, type ChatMessage } from "@/types/chat";

type Status = "idle" | "waiting" | "streaming" | "failed" | "limited";

const STARTERS = [
  "What did Prakasit build for National Telecom?",
  "แพลตฟอร์มนี้ทำอะไรได้บ้าง",
  "Compare fiber and 5G home internet in a table",
];

export function Chat() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [status, setStatus] = React.useState<Status>("idle");
  const [input, setInput] = React.useState("");
  const requestRef = React.useRef<AbortController | null>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const followRef = React.useRef(true);

  const busy = status === "waiting" || status === "streaming";
  const empty = messages.length === 0;

  React.useEffect(() => () => requestRef.current?.abort(), []);

  // Follow the reply unless the reader has scrolled up.
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el && followRef.current) el.scrollTop = el.scrollHeight;
  }, [messages, status]);

  async function ask(history: ChatMessage[]) {
    const request = new AbortController();
    requestRef.current = request;
    followRef.current = true;
    setMessages(history);
    setStatus("waiting");

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: request.signal,
      });
      if (res.status === 429) {
        setStatus("limited");
        return;
      }
      if (!res.ok || !res.body) throw new Error(`Chat request failed (${res.status})`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
        setStatus("streaming");
      }
      if (!reply) throw new Error("Chat returned an empty reply");
      setStatus("idle");
    } catch {
      // "New chat" or leaving the page replaced this request.
      if (requestRef.current !== request) return;
      if (!request.signal.aborted) {
        setStatus("failed");
        return;
      }
      // Stopped before any text arrived: give the question back for editing.
      if (!reply) {
        setMessages(history.slice(0, -1));
        setInput(history[history.length - 1].content);
      }
      setStatus("idle");
    }
  }

  function submit() {
    const content = input.trim();
    if (!content || busy) return;
    setInput("");
    void ask([...messages, { role: "user", content }]);
  }

  function retry() {
    void ask(messages.slice(0, messages.findLastIndex((m) => m.role === "user") + 1));
  }

  function newChat() {
    const request = requestRef.current;
    requestRef.current = null;
    request?.abort();
    setMessages([]);
    setStatus("idle");
    inputRef.current?.focus();
  }

  return (
    <main className="relative flex h-dvh flex-col text-star-dust-white">
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-void-black transition-opacity duration-1000",
          empty ? "opacity-0" : "opacity-80",
        )}
      />

      <header className="relative flex items-center justify-between gap-4 p-6 font-space text-supernova-gold sm:px-10">
        <Waypoint towards="left" href="/showcase" label="Showcase" />
        {!empty && (
          <button type="button" onClick={newChat} className="cursor-pointer underline-offset-4 hover:underline">
            New chat
          </button>
        )}
      </header>

      <div
        ref={scrollRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          followRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        className="relative flex flex-1 flex-col overflow-y-auto px-6"
      >
        {empty ? (
          <div className="m-auto flex w-full max-w-2xl flex-col gap-10 py-6">
            <div className="flex flex-col gap-4">
              <h1 className="font-space text-4xl text-supernova-gold sm:text-6xl">National Telecom</h1>
              <p className="text-lg text-star-dust-white/75">
                Ask about the AI agent platform I led for National Telecom, or anything else, in Thai or English.
              </p>
            </div>
            <ul className="border-t border-supernova-gold/30">
              {STARTERS.map((starter) => (
                <li key={starter} className="border-b border-supernova-gold/30">
                  <button
                    type="button"
                    onClick={() => void ask([{ role: "user", content: starter }])}
                    className="w-full cursor-pointer py-4 text-left transition-[color,padding] duration-200 hover:pl-3 hover:text-supernova-gold"
                  >
                    {starter}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div role="log" className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-6 leading-relaxed">
            {messages.map((message, i) =>
              message.role === "user" ? (
                <p
                  key={i}
                  className="max-w-[85%] self-end border border-supernova-gold/50 bg-void-black px-4 py-2.5 whitespace-pre-wrap wrap-anywhere"
                >
                  {message.content}
                </p>
              ) : (
                <Markdown key={i} text={message.content} />
              ),
            )}
            {status === "waiting" && <p className="animate-pulse font-space text-supernova-gold">Thinking…</p>}
            {(status === "failed" || status === "limited") && (
              <p role="alert" className="border-l-2 border-supernova-gold pl-4">
                {status === "limited"
                  ? "Too many messages at once. Wait a minute, then "
                  : "The reply didn’t come through. "}
                <button
                  type="button"
                  onClick={retry}
                  className="cursor-pointer text-supernova-gold underline underline-offset-4"
                >
                  {status === "limited" ? "try again" : "Try again"}
                </button>
                .
              </p>
            )}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="relative mx-auto w-full max-w-2xl p-6 max-sm:pt-3 sm:px-0"
      >
        <div className="flex items-end gap-2 border border-supernova-gold/50 bg-void-black p-2 transition-colors focus-within:border-supernova-gold">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            autoFocus
            rows={1}
            maxLength={MAX_QUESTION_LENGTH}
            aria-label="Message"
            placeholder="Type a message"
            className="field-sizing-content max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 placeholder:text-star-dust-white/50 focus:outline-none"
          />
          {busy ? (
            <button
              type="button"
              onClick={() => requestRef.current?.abort()}
              aria-label="Stop"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center border border-supernova-gold text-supernova-gold"
            >
              <SquareIcon className="size-4 fill-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center bg-supernova-gold text-void-black disabled:cursor-default disabled:bg-white/10 disabled:text-star-dust-white/50"
            >
              <ArrowUpIcon className="size-5" />
            </button>
          )}
        </div>
      </form>
    </main>
  );
}
