"use client";

import { ArrowUp, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";

import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

interface Message {
  content: string;
  sender: "user" | "bot";
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://portfolio-backend-jg4d.onrender.com";

const GREETING =
  "Hi, I am an AI Assistant that can answer any questions you have about Yash! How can I help you today?";

const SUGGESTIONS = [
  "What is Yash researching right now?",
  "Which projects use PyTorch?",
  "Which hackathons has Yash won?",
];

/** The server sleeps when idle, so say so if the first answer is slow. */
const SLOW_AFTER_MS = 4000;

export default function ChatPanel({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const [failedQuestion, setFailedQuestion] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const log = logRef.current;
    log?.scrollTo({ top: log.scrollHeight });
  }, [messages, isLoading, isSlow, failedQuestion]);

  const request = async (question: string) => {
    setFailedQuestion(null);
    setIsLoading(true);
    const slowTimer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);
    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      if (!response.ok) throw new Error(`Chat request failed: ${response.status}`);
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          content: data.response.answer || "Sorry, I couldn't generate a response.",
          sender: "bot",
        },
      ]);
    } catch (error) {
      console.error(error);
      setFailedQuestion(question);
    } finally {
      clearTimeout(slowTimer);
      setIsSlow(false);
      setIsLoading(false);
    }
  };

  const ask = (question: string) => {
    if (!question.trim() || isLoading) return;
    setMessages((prev) => [...prev, { content: question.trim(), sender: "user" }]);
    setInput("");
    inputRef.current?.focus();
    request(question.trim());
  };

  return (
    <div
      role="dialog"
      aria-label="Ask about Yash"
      hidden={!isOpen}
      className="chat-panel fixed inset-x-0 bottom-0 z-50 h-[min(85dvh,640px)] rounded-t-3xl border bg-card shadow-float sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-20 sm:h-[min(calc(100dvh-7rem),600px)] sm:w-[400px] sm:rounded-3xl"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b py-3 pl-5 pr-3">
          <h2 className="text-lg font-bold">Ask about Yash</h2>
          <Button variant="ghost" size="icon" aria-label="Close chat" onClick={onClose}>
            <X className="size-5" />
          </Button>
        </div>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-5"
        >
          <Bubble sender="bot">{GREETING}</Bubble>

          {messages.length === 0 && (
            <ul className="flex flex-col items-start gap-2">
              {SUGGESTIONS.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => ask(question)}
                    className="rounded-2xl border px-4 py-2.5 text-left font-semibold text-primary transition-colors hover:border-primary"
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {messages.map((message, i) => (
            <Bubble key={i} sender={message.sender}>
              {message.content}
            </Bubble>
          ))}

          {isLoading && (
            <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-muted px-4 py-3.5">
              <span className="sr-only">Writing an answer</span>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="typing-dot size-2 rounded-full bg-muted-foreground"
                  style={{ animationDelay: `${i * 160}ms` }}
                />
              ))}
            </div>
          )}
          {isSlow && (
            <p className="text-[0.9375rem] text-muted-foreground">
              The server is warming up. The first answer can take up to 50 seconds.
            </p>
          )}

          {failedQuestion && (
            <div className="rounded-2xl border p-4">
              <p>
                The assistant didn&apos;t respond. Try again in a minute, or{" "}
                <a href={DATA.contact.social.Email.url} className="text-link">
                  email Yash
                </a>
                .
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-3"
                onClick={() => request(failedQuestion)}
              >
                Try again
              </Button>
            </div>
          )}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            ask(input);
          }}
          className="flex gap-2 border-t p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Your question"
            placeholder="Type your question"
            className="h-11 min-w-0 flex-1 rounded-full border bg-background px-4 text-base placeholder:text-muted-foreground"
          />
          <Button
            type="submit"
            size="icon"
            className="size-11"
            aria-label="Send"
            disabled={isLoading || !input.trim()}
          >
            <ArrowUp className="size-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}

function Bubble({ sender, children }: { sender: Message["sender"]; children: string }) {
  return (
    <div
      className={cn(
        "max-w-[85%] rounded-2xl px-4 py-2.5 leading-normal [overflow-wrap:anywhere]",
        sender === "user"
          ? "self-end rounded-br-md bg-primary text-primary-foreground"
          : "self-start rounded-bl-md bg-muted",
      )}
    >
      {sender === "user" ? (
        children
      ) : (
        <Markdown className="prose prose-p:my-0 prose-p:leading-normal prose-ul:my-2 prose-li:my-0.5 prose-li:marker:text-foreground max-w-none space-y-2 text-foreground dark:prose-invert">
          {children}
        </Markdown>
      )}
    </div>
  );
}
