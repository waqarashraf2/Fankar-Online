"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import HowItWorks from "@/components/HowItWorks";
import BookingWizardModal from "@/components/BookingWizardModal";
import { ShieldCheck, FileCheck2, DollarSign, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HowWeWorkPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Transparent & Professional Management</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            How We <span className="gold-gradient-text">Work</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Our step-by-step roadmap guarantees seamless artist coordination, transparent pricing, legally binding contracts, and zero on-ground hassle.
          </p>
        </div>
      </div>

      <HowItWorks onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Detailed Payment Terms & Contract Guarantee */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl glass-panel border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <FileCheck2 className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-bold text-white">1. Legally Binding Contracts</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Every booking is formalized with an official talent agreement outlining performance duration, call times, cancellation terms, and sound rider specifications.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-bold text-white">2. Milestone Payment Terms</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Standard payments are structured safely: 50% advance upon contract signing to lock the date, and remaining balance settled prior to sound check on event day.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel border border-white/5 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-lg font-bold text-white">3. On-Ground Rider Supervision</h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Our seasoned event managers accompany the artist on-site, supervising sound checks, green room amenities, stage entry, and security protocol.
            </p>
          </div>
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
