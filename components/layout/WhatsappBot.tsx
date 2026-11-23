"use client";

import { useState, useCallback } from "react";
import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { Phone, MessageCircle, Clock, SendHorizonal } from "lucide-react";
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

const WHATSAPP_NUMBER = "919990013518";

const QUICK_MESSAGES = [
  {
    label: "I want to know about products",
    message: "Hi, I want to know about your JCB spare parts and their prices.",
  },
  {
    label: "I need a price quote",
    message:
      "Hi, I need a price quote for JCB spare parts. Please share your catalog.",
  },
  {
    label: "I have a complaint",
    message: "Hi, I have a complaint regarding a product I purchased.",
  },
  {
    label: "Become a dealer",
    message:
      "Hi, I'm interested in becoming a dealer for Niks Spares. Please share the details.",
  },
];

export default function WhatsappBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState("");
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard")) return null;

  const openWhatsApp = useCallback((message: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  }, []);

  return (
    <>
      <motion.div
        className="fixed right-4 bottom-18 lg:bottom-22 z-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 2,
        }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          className="flex lg:h-16 lg:w-16 h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30"
          whileHover={{
            scale: 1.1,
            boxShadow: "0 10px 30px -5px rgba(34, 197, 94, 0.4)",
          }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <FaWhatsapp className="lg:size-8 size-6" />
        </motion.button>
      </motion.div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="right" className="sm:max-w-md">
          <SheetHeader className="border-b p-4">
            <SheetTitle className="flex items-center gap-2 text-green-600">
              <FaWhatsapp className="size-5" />
              Chat with Niks Spares
            </SheetTitle>
            <SheetDescription>
              Get instant support on WhatsApp.
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Quick Actions
              </p>
              <Button
                variant="outline"
                className="flex h-12 w-full cursor-pointer items-center justify-start gap-3 border-green-200 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                onClick={() =>
                  openWhatsApp("Hi, I need help with JCB spare parts.")
                }
              >
                <MessageCircle className="size-5 shrink-0 text-green-500" />
                <span>Chat on WhatsApp</span>
              </Button>
              <Button
                variant="outline"
                className="flex h-12 w-full cursor-pointer items-center justify-start gap-3"
                asChild
              >
                <a href={`tel:+91${WHATSAPP_NUMBER}`}>
                  <Phone className="size-5 shrink-0 text-green-500" />
                  <span>Call Us</span>
                </a>
              </Button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Quick Messages
              </p>
              {QUICK_MESSAGES.map((item) => (
                <button
                  key={item.label}
                  onClick={() => openWhatsApp(item.message)}
                  className="w-full cursor-pointer rounded-lg border p-3 text-left text-sm transition-colors hover:border-green-200 hover:bg-green-50"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Custom Message
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && customMessage.trim()) {
                      openWhatsApp(customMessage.trim());
                    }
                  }}
                />
                <Button
                  size="icon"
                  className="shrink-0 cursor-pointer bg-green-500 hover:bg-green-600"
                  disabled={!customMessage.trim()}
                  onClick={() => openWhatsApp(customMessage.trim())}
                >
                  <SendHorizonal className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-t p-4 text-xs text-muted-foreground">
            <Clock className="size-4 shrink-0" />
            <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
