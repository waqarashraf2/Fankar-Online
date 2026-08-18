"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { SITE_INFO } from "@/data/fankarData";
import { Phone, Mail, MapPin, Send, MessageSquare, Check, Sparkles } from "lucide-react";

export default function ContactUsPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Phone className="w-3.5 h-3.5" />
            <span>24/7 Talent Booking Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Contact <span className="gold-gradient-text">Fankar Online</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Have questions about artist availability, stage equipment, or custom event packages? Our senior talent consultants are available 24/7.
          </p>
        </div>
      </div>

      {/* Contact Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details & Offices */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-panel border border-white/5 space-y-6">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                Direct Contact Channels
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/30 transition-all text-zinc-200"
                >
                  <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Phone Hotline</span>
                    <strong>{SITE_INFO.phone}</strong>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20inquire%20about%20artist%20booking`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all text-emerald-300"
                >
                  <MessageSquare className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-emerald-400/70 block">WhatsApp Priority Desk</span>
                    <strong>+92 336 9925660</strong>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/30 transition-all text-zinc-200"
                >
                  <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Email Address</span>
                    <strong>{SITE_INFO.email}</strong>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 text-zinc-200">
                  <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Regional Office Hubs</span>
                    <strong>Karachi • Lahore • Islamabad</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-amber-500/30 bg-[#090a0f] shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Send Us A Direct Message</h3>
            <p className="text-xs text-zinc-400 mb-6">Our talent coordinator will reply within 2-4 hours.</p>

            {formSent ? (
              <div className="p-8 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                <Check className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
                <h4 className="text-base font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-zinc-300 mt-1">Thank you for reaching out. We will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0300 1234567"
                      className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Target City</label>
                    <input
                      type="text"
                      placeholder="e.g. Lahore / Karachi"
                      className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Message / Requirement *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your event, artist requirements, dates, and audience size..."
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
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
