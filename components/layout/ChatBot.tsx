"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Bot, Send, User, X, Sparkles, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { aiChatBot } from "@/actions/ai-chat-bot";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the Niks Spares assistant. Ask me about our JCB spare parts, place an order, become a dealer, or anything else about our business!",
  createdAt: Date.now(),
};

const QUICK_SUGGESTIONS = [
  "What parts do you offer?",
  "How do I place an order?",
  "Do you ship internationally?",
  "Become a dealer",
];

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const scrollToBottom = useCallback(() => {
    // Target the Radix ScrollArea viewport (the real scroll container) and
    // set scrollTop directly. Using `scrollIntoView` scrolls every scrollable
    // ancestor (including the whole page), which breaks the chat's scroll.
    const viewport = scrollAreaRef.current?.querySelector<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    );
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    } else {
      messagesEndRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [reduceMotion]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  if (pathname.startsWith("/dashboard")) return null;

  const handleSend = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: Date.now(),
    };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await aiChatBot(updatedMessages);
      const reply: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          res.success && res.text
            ? res.text
            : res.message ||
              "Sorry, I couldn't process that. Please try again.",
        createdAt: Date.now(),
      };
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Something went wrong. Please try again.",
          createdAt: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showSuggestions = messages.length <= 1 && !isLoading;

  return (
    <>
      {/* Floating action button */}
      <motion.div
        className="fixed right-4 bottom-4 z-40"
        initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 2.5,
        }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          aria-label="Open Niks Spares assistant"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-amber-500 text-primary-foreground shadow-lg shadow-primary/30 ring-1 ring-white/20 lg:h-16 lg:w-16"
          whileHover={
            reduceMotion
              ? undefined
              : {
                  scale: 1.08,
                  boxShadow: "0 12px 32px -6px rgba(234, 179, 8, 0.5)",
                }
          }
          whileTap={reduceMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-primary/40 opacity-0 blur-md transition-opacity group-hover:opacity-100"
          />
          <Bot className="relative size-6 lg:size-7" />
          {/* pulse */}
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 flex size-3.5"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-3.5 rounded-full bg-emerald-500 ring-2 ring-background" />
          </span>
        </motion.button>
      </motion.div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="flex h-full w-full flex-col gap-0 p-0 sm:max-w-md"
        >
          {/* Header */}
          <SheetHeader className="relative overflow-hidden border-b-0 bg-gradient-to-br from-primary via-amber-500 to-primary p-5 text-primary-foreground">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl"
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm ring-1 ring-white/30">
                  <Bot className="size-6" />
                </div>
                <div className="flex flex-col">
                  <SheetTitle className="text-base font-bold text-primary-foreground">
                    Niks Spares Assistant
                  </SheetTitle>
                  <SheetDescription className="flex items-center gap-1.5 text-xs text-primary-foreground/85">
                    <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_6px] shadow-emerald-300/80" />
                    Online · replies instantly
                  </SheetDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="rounded-full text-primary-foreground hover:bg-white/20 hover:text-primary-foreground"
              >
                <X className="size-5" />
              </Button>
            </div>
          </SheetHeader>

          {/* Messages */}
          <ScrollArea
            ref={scrollAreaRef}
            className="min-h-0 flex-1 bg-muted/30"
          >
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex flex-col gap-4 p-4"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={cn(
                      "flex items-end gap-2.5",
                      msg.role === "user" ? "flex-row-reverse" : "flex-row",
                    )}
                  >
                    {/* Avatar */}
                    <div
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full ring-1",
                        msg.role === "assistant"
                          ? "bg-primary/15 text-primary ring-primary/20"
                          : "bg-primary text-primary-foreground ring-primary/40",
                      )}
                    >
                      {msg.role === "assistant" ? (
                        <Bot className="size-4" />
                      ) : (
                        <User className="size-4" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={cn(
                        "group relative max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm",
                        msg.role === "user"
                          ? "rounded-br-md bg-primary text-primary-foreground"
                          : "rounded-bl-md border border-border/60 bg-card text-card-foreground",
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words">
                        {msg.content}
                      </p>
                      <span
                        className={cn(
                          "mt-1 block text-[10px] opacity-60",
                          msg.role === "user"
                            ? "text-right text-primary-foreground/70"
                            : "text-muted-foreground",
                        )}
                      >
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    key="typing"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-end gap-2.5"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/20">
                      <Bot className="size-4" />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border/60 bg-card px-4 py-3 shadow-sm">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="size-2 rounded-full bg-primary/70"
                          animate={
                            reduceMotion
                              ? undefined
                              : { y: [0, -5, 0], opacity: [0.5, 1, 0.5] }
                          }
                          transition={
                            reduceMotion
                              ? undefined
                              : {
                                  duration: 0.9,
                                  repeat: Infinity,
                                  delay: i * 0.15,
                                  ease: "easeInOut",
                                }
                          }
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick suggestions */}
              <AnimatePresence>
                {showSuggestions && (
                  <motion.div
                    key="suggestions"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                    className="flex flex-wrap gap-2 pt-2"
                  >
                    {QUICK_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSend(s)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Sparkles className="size-3 text-primary" />
                        {s}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Composer */}
          <div className="border-t bg-background/80 p-3 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card p-1.5 shadow-sm transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MessageCircle className="size-4" />
              </div>
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                disabled={isLoading}
                aria-label="Message input"
                className="h-9 flex-1 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0"
              />
              <Button
                type="button"
                size="icon"
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="size-9 shrink-0 rounded-xl bg-gradient-to-br from-primary to-amber-500 text-primary-foreground shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30 disabled:opacity-40"
              >
                <Send className="size-4" />
              </Button>
            </div>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              Powered by Niks Spares AI · Responses may vary
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
