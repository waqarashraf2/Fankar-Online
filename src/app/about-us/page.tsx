"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { SITE_INFO } from "@/data/fankarData";
import { Sparkles, ShieldCheck, Trophy, Users, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutUsPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pioneering Pakistan&apos;s Live Music Economy</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            About <span className="gold-gradient-text">Fankar Online</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            The first and premier online artist management and booking portal of Pakistan, connecting extraordinary talent with events that inspire.
          </p>
        </div>
      </div>

      {/* Story & Vision */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Revolutionizing How Pakistan Books <span className="gold-gradient-text">Celebrity Talent</span>
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Founded with the bold vision to eliminate middlemen, hidden markups, and uncoordinated event logistics, Fankar Online has evolved into Pakistan&apos;s most trusted artist booking and event production company.
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Over the last decade, we have orchestrated over 2,500+ successful live performances—ranging from private celebrity mehfils in Islamabad and grand destination weddings in Lahore, to stadium concerts in Attock and international tours in Dubai and the UK.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-semibold text-amber-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>500+ Verified Artists</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>100% Contract Backed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Pro Line Array Sound</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>24/7 Dedicated Support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/30 shadow-2xl p-2 bg-zinc-950">
              <img
                src={SITE_INFO.logo}
                alt="Fankar Online"
                className="w-full h-auto object-contain rounded-2xl p-6"
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SITE_INFO.stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl glass-panel border border-white/10 text-center">
              <div className="text-3xl font-extrabold gold-gradient-text mb-1">{stat.value}</div>
              <div className="text-xs font-bold text-white">{stat.label}</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">{stat.subtitle}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer onOpenBookingModal={() => setBookingModalOpen(true)} />

      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
        />
      )}

      <FloatingConcierge onOpenBookingModal={() => setBookingModalOpen(true)} />
    </main>
  );
}
