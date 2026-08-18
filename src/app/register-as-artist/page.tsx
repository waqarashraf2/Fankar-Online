"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { CATEGORIES } from "@/data/fankarData";
import { Sparkles, Mic2, Music, Check, Send } from "lucide-react";

export default function RegisterArtistPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Mic2 className="w-3.5 h-3.5" />
            <span>Join Pakistan&apos;s Largest Artist Booking Portal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Register As An <span className="gold-gradient-text">Artist</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Are you a singer, comedian, musician, host, or band? Get listed on Fankar Online and receive direct bookings for corporate galas, concerts, and wedding shows.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-8 rounded-3xl glass-panel border border-amber-500/30 bg-[#090a0f] shadow-2xl">
          {submitted ? (
            <div className="p-8 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              <Check className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Application Submitted!</h3>
              <p className="text-xs text-zinc-300 mt-2">
                Our talent A&R team will review your audio/video profile and contact you within 48 hours to complete your verification and listing.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Stage Name / Band Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asad Ali / The Velocity Band"
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Category / Primary Genre *</label>
                  <select
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name} className="bg-[#0b0c10]">
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Contact Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300 1234567"
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Official Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="artist@example.com"
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Base City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lahore / Karachi / Islamabad"
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">YouTube / Spotify / Social Link *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://youtube.com/..."
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Artist Biography & Achievements</label>
                <textarea
                  rows={4}
                  placeholder="Share a brief overview of your musical style, past performances, and notable songs..."
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Artist Registration Application</span>
              </button>
            </form>
          )}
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
