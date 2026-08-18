"use client";

import React from "react";
import { 
  Search, 
  Calendar, 
  FileCheck2, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Headphones
} from "lucide-react";

interface HowItWorksProps {
  onOpenBookingModal: () => void;
}

const STEPS = [
  {
    number: "01",
    icon: <Search className="w-6 h-6 text-amber-400" />,
    title: "Select & Inquire",
    desc: "Browse our curated catalog of verified Pakistani and international artists, singers, and comedians, then send your inquiry with one tap.",
  },
  {
    number: "02",
    icon: <Calendar className="w-6 h-6 text-amber-400" />,
    title: "Calendar & Direct Quotes",
    desc: "Our talent manager checks the artist's availability for your dates and provides transparent, official management pricing with zero hidden markups.",
  },
  {
    number: "03",
    icon: <FileCheck2 className="w-6 h-6 text-amber-400" />,
    title: "Formal Contract & Rider",
    desc: "We lock the booking with a binding contract, clear milestone payments, and comprehensive hospitality and sound rider management.",
  },
  {
    number: "04",
    icon: <Sparkles className="w-6 h-6 text-amber-400" />,
    title: "Flawless Live Execution",
    desc: "Our on-ground stage and sound coordinators ensure the artist arrives punctually, completes sound check, and delivers an unforgettable show.",
  },
];

export default function HowItWorks({ onOpenBookingModal }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#07080b] relative overflow-hidden border-t border-white/5">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Few Clicks Away Booking Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Fankar Online <span className="gold-gradient-text">Works</span>
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            From your initial inquiry to the final standing ovation, we make booking top celebrity talent transparent, professional, and completely stress-free.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative mb-14">
          {STEPS.map((step, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl glass-panel glass-panel-hover border border-white/5 flex flex-col justify-between group"
            >
              <div>
                {/* Number Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                    {step.icon}
                  </div>
                  <span className="text-3xl font-extrabold text-white/20 group-hover:text-amber-400/40 transition-colors">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Bottom Step Indicator */}
              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-amber-400/80 font-medium">
                <span>Step {step.number}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="p-8 rounded-3xl glass-panel border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-black to-amber-950/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Ready to Book Your Favorite Artist for an Upcoming Event?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Our 24/7 dedicated artist management team is standing by to assist you.
            </p>
          </div>

          <button
            onClick={onOpenBookingModal}
            className="px-8 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all text-sm flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <span>Start Free Booking Inquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
