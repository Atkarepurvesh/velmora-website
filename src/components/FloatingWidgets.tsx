"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/velmoraData";

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const QUICK_REPLIES = [
  "WhatsApp Automation",
  "Website Development",
  "AI Sales & Voice Agent",
  "Export Buyer Research",
];

function getBotReply(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("whatsapp")) {
    return "Velmora's WhatsApp Automation handles 24/7 customer replies, product catalogue sharing, lead qualification, and CRM sync with human handover. Would you like to book a free demo?";
  }
  if (q.includes("website") || q.includes("catalogue")) {
    return "We build fast, SEO-ready corporate websites, e-commerce stores, and interactive digital catalogues (typically 2–4 weeks). You can explore our Website & Digital Solutions page or book a consultation.";
  }
  if (q.includes("export")) {
    return "Our Export & B2B Growth service covers HS-code buyer research, B2B marketplace optimization, and multi-timezone AI follow-up so you connect with verified global importers.";
  }
  if (q.includes("ai") || q.includes("voice") || q.includes("sales") || q.includes("rag")) {
    return "We deploy 10 specialized AI solutions including AI Chatbots, Voice Agents, Sales Agents, Support Agents, and RAG/MCP Knowledge Bases — all ready to integrate with your CRM or Syntrixa360.";
  }
  return "Thanks for reaching out to Velmora! You can explore our 5 core service categories, 10 AI solutions, or click 'Book Consultation' to speak with our team directly.";
}

export function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hello! Welcome to Velmora. Ask me about AI Automation, WhatsApp Bots, Websites, Export Growth, or booking a free consultation.",
    },
  ]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { sender: "user", text: trimmed };
    const botMsg: ChatMessage = { sender: "bot", text: getBotReply(trimmed) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* AI Chatbot Popover */}
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Velmora AI Assistant"
          className="w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-96"
        >
          <div className="flex items-center justify-between bg-[#061C35] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5B94F] text-[#061C35]">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold">Velmora AI Assistant</p>
                <p className="text-[11px] text-slate-300">Instant Demo &amp; Service Guide</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close AI Assistant"
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#0879C9] text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 py-2">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-[#061C35] hover:border-[#0879C9] hover:text-[#0879C9]"
              >
                {qr}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a service..."
              aria-label="Ask Velmora AI Assistant"
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0879C9]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="rounded-lg bg-[#0879C9] p-2 text-white hover:bg-[#0663A6]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="border-t border-slate-100 bg-slate-50 px-3 py-2 text-center">
            <Link
              href="/contact"
              onClick={() => setChatOpen(false)}
              className="text-xs font-semibold text-[#0879C9] hover:underline"
            >
              Book Free Business Consultation →
            </Link>
          </div>
        </div>
      )}

      {/* Floating Buttons */}
      <div className="flex items-center gap-3">
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-500"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Toggle Velmora AI Assistant"
          aria-expanded={chatOpen}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#061C35] text-[#E5B94F] shadow-lg ring-2 ring-[#E5B94F]/40 transition-transform hover:scale-105"
        >
          <Bot className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
