"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/25 to-[#07080b]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Privacy <span className="gold-gradient-text">Policy</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-2">Last updated: 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-zinc-300 text-sm leading-relaxed space-y-6">
        <p>
          At <strong>Fankar Online</strong>, we prioritize the confidentiality and data security of our event clients, corporate partners, and artist talents. This Privacy Policy details how we collect, safeguard, and process your booking inquiries.
        </p>

        <h2 className="text-lg font-bold text-white">1. Information Collection</h2>
        <p>
          We collect organizer contact information, event dates, venues, and artist preferences solely to check calendar availability, issue formal management quotes, and process legal performance agreements.
        </p>

        <h2 className="text-lg font-bold text-white">2. Confidentiality & Non-Disclosure</h2>
        <p>
          Private client event dates, guest lists, and corporate booking contracts are held under strict non-disclosure. We do not sell or share personal organizer data with unauthorized third parties.
        </p>

        <h2 className="text-lg font-bold text-white">3. Security</h2>
        <p>
          All electronic booking records, invoice vouchers, and agreements are protected using industry-standard encrypted communication channels.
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
