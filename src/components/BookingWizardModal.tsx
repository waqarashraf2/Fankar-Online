"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { 
  X, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Users, 
  Phone, 
  Mail, 
  User, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  Building,
  Music,
  Check,
  Send
} from "lucide-react";
import { ARTISTS, SITE_INFO } from "@/data/fankarData";

interface BookingWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialArtistName?: string;
}

const EVENT_TYPES = [
  { id: "wedding", label: "Wedding / Mehndi / Sangeet", desc: "High-energy entertainment, Qawwali, or live singing" },
  { id: "corporate", label: "Corporate Gala / Award Night", desc: "Professional hosting, celebrity performance, stage production" },
  { id: "concert", label: "Public / Ticketed Concert", desc: "Stadium / open-air festival with complete rider sound" },
  { id: "university", label: "University / College Fest", desc: "Youth icons, pop bands & student crowd management" },
  { id: "mehfil", label: "Private VIP Sufi / Ghazal Mehfil", desc: "Intimate gathering for classical & sufi enthusiasts" },
  { id: "pr", label: "Brand Launch / TV / PR Appearance", desc: "Celebrity ribbon cutting, media interaction & endorsement" },
];

const AUDIENCE_SIZES = ["Under 150 Guests", "150 - 500 Guests", "500 - 1,500 Guests", "1,500 - 5,000+ Guests"];

const CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Sialkot",
  "Gujranwala",
  "Dubai / UAE",
  "UK / Overseas",
  "Other City"
];

export default function BookingWizardModal({
  isOpen,
  onClose,
  initialArtistName = "",
}: BookingWizardModalProps) {
  const [step, setStep] = useState(1);
  const [selectedArtist, setSelectedArtist] = useState(initialArtistName || "Atif Aslam");
  const [eventType, setEventType] = useState("Corporate Gala / Award Night");
  const [eventDate, setEventDate] = useState("");
  const [city, setCity] = useState("Lahore");
  const [audienceSize, setAudienceSize] = useState("150 - 500 Guests");
  const [venueType, setVenueType] = useState("Indoor Banquet / Ballroom");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete booking
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep(4);
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (err) {
          // ignore
        }
      }, 600);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Artist Booking Inquiry via Fankar Online Portal*%0A%0A` +
      `*Artist Required:* ${selectedArtist}%0A` +
      `*Event Type:* ${eventType}%0A` +
      `*Tentative Date:* ${eventDate || "To be decided"}%0A` +
      `*City/Venue:* ${city} (${venueType})%0A` +
      `*Expected Gathering:* ${audienceSize}%0A%0A` +
      `*Client Name:* ${clientName}%0A` +
      `*Contact:* ${clientPhone}%0A` +
      `*Email:* ${clientEmail || "Not provided"}%0A` +
      `*Organization/Event:* ${companyName || "Private"}%0A` +
      `*Notes:* ${notes || "None"}`;
    return `https://wa.me/${SITE_INFO.whatsapp}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl glass-panel border border-amber-500/30 shadow-2xl bg-[#08090d] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Progress Bar */}
        {step <= 3 && (
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-400 mb-2">
              <span className={step >= 1 ? "text-amber-400" : ""}>1. Artist & Event</span>
              <span className={step >= 2 ? "text-amber-400" : ""}>2. Date & Venue</span>
              <span className={step >= 3 ? "text-amber-400" : ""}>3. Contact & Submit</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 1: Artist Selection & Event Type */}
        {step === 1 && (
          <form onSubmit={handleNextStep}>
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Book An <span className="gold-gradient-text">Artist</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Select your required celebrity and occasion type to check instant calendar availability.
              </p>
            </div>

            {/* Select Artist */}
            <div className="mb-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Select Artist / Performer *
              </label>
              <select
                value={selectedArtist}
                onChange={(e) => setSelectedArtist(e.target.value)}
                required
                className="w-full px-4 py-3.5 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
              >
                {ARTISTS.map((a) => (
                  <option key={a.id} value={a.name} className="bg-[#0b0c10] text-zinc-200">
                    {a.name} — ({a.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Event Type Grid */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Event Type / Occasion *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EVENT_TYPES.map((type) => {
                  const isSelected = eventType === type.label;
                  return (
                    <div
                      key={type.id}
                      onClick={() => setEventType(type.label)}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        isSelected
                          ? "bg-amber-500/20 border-amber-400 text-white shadow-md shadow-amber-500/10"
                          : "bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{type.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{type.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Next: Date & Location Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Step 2: Date, City & Gathering Size */}
        {step === 2 && (
          <form onSubmit={handleNextStep}>
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Date & <span className="gold-gradient-text">Venue Details</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Let us know where and when your event will take place.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {/* Event Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Event Date (Tentative) *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
                  />
                </div>
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  City / Location *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c} className="bg-[#0b0c10]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Venue Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Venue Type
                </label>
                <select
                  value={venueType}
                  onChange={(e) => setVenueType(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
                >
                  <option value="Indoor Banquet / Ballroom" className="bg-[#0b0c10]">Indoor Banquet / Ballroom</option>
                  <option value="Outdoor Lawn / Open Air" className="bg-[#0b0c10]">Outdoor Lawn / Open Air</option>
                  <option value="Stadium / Expo Ground" className="bg-[#0b0c10]">Stadium / Expo Ground</option>
                  <option value="Private Farmhouse / Residence" className="bg-[#0b0c10]">Private Farmhouse / Residence</option>
                  <option value="Auditorium / Theatre" className="bg-[#0b0c10]">Auditorium / Theatre</option>
                </select>
              </div>

              {/* Expected Gathering */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Expected Audience
                </label>
                <select
                  value={audienceSize}
                  onChange={(e) => setAudienceSize(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm"
                >
                  {AUDIENCE_SIZES.map((size) => (
                    <option key={size} value={size} className="bg-[#0b0c10]">
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3.5 bg-white/5 hover:bg-white/10 text-zinc-300 font-bold rounded-xl text-sm border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="w-2/3 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Next: Contact Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Contact & Submit */}
        {step === 3 && (
          <form onSubmit={handleNextStep}>
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Contact & <span className="gold-gradient-text">Verification</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Our talent manager will confirm availability with {selectedArtist} within 2-4 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Full Name / Organizer *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Imran Khan / Sarah Ali"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm placeholder-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm placeholder-zinc-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm placeholder-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Company / Family Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bank of Punjab / Private Family"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-4 py-3 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-sm placeholder-zinc-500"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                Special Requests / Sound Equipment Needed
              </label>
              <textarea
                rows={2}
                placeholder="Specify if you also require Line Array sound, Stage Lighting, LED walls, or green room hospitality..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 bg-black/60 rounded-xl text-white border border-white/15 focus:border-amber-500 focus:outline-none text-xs sm:text-sm placeholder-zinc-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3.5 bg-white/5 hover:bg-white/10 text-zinc-300 font-bold rounded-xl text-sm border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-2/3 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Checking Availability...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Official Booking Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Success & WhatsApp Dispatch */}
        {step === 4 && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto mb-5 text-emerald-400 shadow-xl shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Inquiry <span className="gold-gradient-text">Received!</span>
            </h2>

            <p className="text-sm text-zinc-300 max-w-md mx-auto mb-6">
              Thank you, <strong>{clientName || "Valued Client"}</strong>! Your request to book <strong>{selectedArtist}</strong> for <strong>{city}</strong> has been logged in our VIP talent priority queue.
            </p>

            {/* Summary Box */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left text-xs text-zinc-300 space-y-2 mb-6 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-zinc-500">Artist:</span>
                <span className="font-bold text-amber-400">{selectedArtist}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Event Occasion:</span>
                <span className="font-semibold text-white">{eventType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Location:</span>
                <span className="font-semibold text-white">{city} ({venueType})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Target Date:</span>
                <span className="font-semibold text-white">{eventDate || "Flexible"}</span>
              </div>
            </div>

            <div className="space-y-3 max-w-md mx-auto">
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold rounded-xl shadow-lg shadow-emerald-500/20 text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Instant WhatsApp Confirmation with Manager</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-3 bg-white/10 hover:bg-white/15 text-zinc-300 font-semibold rounded-xl text-xs"
              >
                Done / Browse More Artists
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
