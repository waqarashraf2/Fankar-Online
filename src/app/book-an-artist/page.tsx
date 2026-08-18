"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { ARTISTS, SITE_INFO } from "@/data/fankarData";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Phone, 
  Mail, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Award
} from "lucide-react";
import Link from "next/link";

export default function BookAnArtistPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState("Atif Aslam");

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header Banner */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Booking Facilitation Portal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Book Your Favorite <span className="gold-gradient-text">Artist Now</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Fill in your event requirements below to check official artist calendar dates, rider logistics, and transparent management fee quotes within 2 to 4 hours.
          </p>
        </div>
      </div>

      {/* Booking Form Card Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Booking Trigger Form */}
          <div className="lg:col-span-8 p-8 rounded-3xl glass-panel border border-amber-500/30 shadow-2xl bg-[#090a0f]">
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
              <div>
                <h2 className="text-xl font-bold text-white">Event Booking Wizard</h2>
                <p className="text-xs text-zinc-400">Step-by-step verified artist reservation</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                100% Contract Protected
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Select Required Artist / Performer
                </label>
                <select
                  value={selectedArtist}
                  onChange={(e) => setSelectedArtist(e.target.value)}
                  className="w-full px-4 py-3.5 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
                >
                  {ARTISTS.map((a) => (
                    <option key={a.id} value={a.name} className="bg-[#0b0c10]">
                      {a.name} — ({a.category})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                <div className="text-xs font-bold text-white uppercase tracking-wider">
                  What happens when you book through Fankar Online?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Direct Artist Management Verification</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Fixed Transparent Management Pricing</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Complete Stage & Sound Rider Supervision</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span>Formal Legally Binding Contract</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="w-full py-4 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-extrabold rounded-2xl shadow-xl shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Launch Interactive Booking Wizard</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-zinc-500">
                Prefer direct voice call? Call our 24/7 hotline at <a href={`tel:${SITE_INFO.phone}`} className="text-amber-400 font-bold underline">{SITE_INFO.phone}</a>
              </div>
            </div>
          </div>

          {/* Right Column: Why Book With Us */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl glass-panel border border-white/5 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Why Fankar Online?</span>
              </h3>

              <div className="space-y-3 text-xs text-zinc-400">
                <div>
                  <strong className="text-white block mb-0.5">1. Pakistan&apos;s #1 Portal</strong>
                  Over 10+ years of trusted experience managing top concerts, corporate award galas, and high-profile weddings.
                </div>
                <div>
                  <strong className="text-white block mb-0.5">2. Guaranteed Show Execution</strong>
                  No last-minute artist cancellations or rider confusion. Our dedicated coordinators travel on-site.
                </div>
                <div>
                  <strong className="text-white block mb-0.5">3. International Tours</strong>
                  Regular facilitation for artists performing in Dubai, UK, USA, Canada, and Europe.
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-black to-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
              <Phone className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-bold text-white">Instant WhatsApp Concierge</h4>
              <p className="text-xs text-zinc-400">Speak directly with our senior talent management consultant right now.</p>
              <a
                href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20book%20an%20artist`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl text-xs shadow-lg shadow-emerald-500/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer onOpenBookingModal={() => setBookingModalOpen(true)} />

      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          initialArtistName={selectedArtist}
        />
      )}

      <FloatingConcierge onOpenBookingModal={() => setBookingModalOpen(true)} />
    </main>
  );
}
