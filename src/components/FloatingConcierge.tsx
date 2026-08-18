"use client";

import React, { useState } from "react";
import { Phone, Calendar, Sparkles, MessageCircle, X } from "lucide-react";
import { SITE_INFO } from "@/data/fankarData";

interface FloatingConciergeProps {
  onOpenBookingModal: () => void;
}

export default function FloatingConcierge({ onOpenBookingModal }: FloatingConciergeProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Expanded Quick Contact Card */}
      {isOpen && (
        <div className="p-4 rounded-2xl glass-panel border border-amber-500/40 shadow-2xl bg-[#090a0f] max-w-xs animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-white">Talent Booking Desk</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-zinc-300 mb-3 leading-relaxed">
            Need urgent artist confirmation, date availability, or custom rider quotation?
          </p>

          <div className="space-y-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBookingModal();
              }}
              className="w-full py-2.5 px-3 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-amber-500/20"
            >
              <Calendar className="w-4 h-4" />
              <span>Open Booking Wizard</span>
            </button>

            <a
              href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20inquire%20about%20artist%20booking`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Desk</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-4 rounded-full bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 text-zinc-950 shadow-2xl shadow-amber-500/40 hover:scale-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
        aria-label="Artist Concierge"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-zinc-950"></span>
        </span>
        <Sparkles className="w-6 h-6 text-zinc-950 group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}
