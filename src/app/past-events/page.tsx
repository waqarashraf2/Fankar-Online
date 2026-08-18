"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import PastEventsGallery from "@/components/PastEventsGallery";
import BookingWizardModal from "@/components/BookingWizardModal";
import { Trophy, Calendar, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function PastEventsPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Over 2,500+ Mega Events Delivered</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Our Past <span className="gold-gradient-text">Events & Highlights</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Take a look at some of the most iconic concerts, corporate annual award nights, and high-energy festivals powered by Fankar Online.
          </p>
        </div>
      </div>

      <PastEventsGallery onOpenBookingModal={() => setBookingModalOpen(true)} />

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
