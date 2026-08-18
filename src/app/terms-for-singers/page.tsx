"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";

export default function TermsForSingersPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/25 to-[#07080b]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Terms for <span className="gold-gradient-text">Singers & Artists</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-2">Artist Management Guidelines & Rider Policies</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-zinc-300 text-sm leading-relaxed space-y-6">
        <h2 className="text-lg font-bold text-white">1. Professional Representation & Booking Exclusivity</h2>
        <p>
          Fankar Online represents listed vocalists, bands, and comedians for designated corporate, public, and private event contracts. All performance milestones are coordinated directly between our talent desk and the artist&apos;s management.
        </p>

        <h2 className="text-lg font-bold text-white">2. Technical Sound & Stage Riders</h2>
        <p>
          Clients agreeing to an artist booking must strictly adhere to the technical sound rider (Line Array capacity, microphone specs, foldback monitors, acoustic checks, and green room hospitality) specified in the official rider document.
        </p>

        <h2 className="text-lg font-bold text-white">3. Punctuality & Call Times</h2>
        <p>
          Artists agree to arrive for sound check at the agreed-upon call time, and deliver the full agreed performance duration with high professional integrity.
        </p>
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
