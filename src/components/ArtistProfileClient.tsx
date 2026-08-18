"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { Artist, SITE_INFO } from "@/data/fankarData";
import { 
  Star, 
  Calendar, 
  CheckCircle, 
  Volume2, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  ArrowRight,
  Disc,
  ArrowLeft,
  Award
} from "lucide-react";
import Link from "next/link";

interface ArtistProfileClientProps {
  artist: Artist;
  relatedArtists: Artist[];
}

export default function ArtistProfileClient({
  artist,
  relatedArtists,
}: ArtistProfileClientProps) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [playingTrackIndex, setPlayingTrackIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Breadcrumb Header */}
      <div className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/20 to-[#07080b]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/artists" className="hover:underline">Artists</Link>
            <span>/</span>
            <span className="text-zinc-400">{artist.name}</span>
          </div>

          <Link href="/artists" className="text-xs text-zinc-400 hover:text-amber-400 flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Artists</span>
          </Link>
        </div>
      </div>

      {/* Main Profile Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Image & Quick Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/30 shadow-2xl bg-zinc-950">
              <div className="relative h-[420px] sm:h-[480px] w-full">
                <img
                  src={artist.image}
                  alt={`Book ${artist.name} in Pakistan - Fankar Online`}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/30 to-transparent" />
                
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-bold text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                    Verified Exclusive Profile
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded-lg bg-amber-950/80 backdrop-blur-md text-xs font-bold text-amber-300 border border-amber-500/30">
                    {artist.category}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                    {artist.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                    {artist.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400">Rating & Reviews:</span>
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {artist.rating} / 5.0 ({artist.reviewsCount} verified reviews)
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400">Total Live Performances:</span>
                <span className="text-white font-bold">{artist.eventsCount} Shows Completed</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-zinc-400">Base Location:</span>
                <span className="text-white font-bold">{artist.city}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-400">Booking Status:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  {artist.availability}
                </span>
              </div>
            </div>

            {/* Direct Booking Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/40 via-black to-amber-950/40 border border-amber-500/40 shadow-xl space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">Book {artist.name} for Your Event</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Direct management rates & verified rider support.</p>
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 text-sm flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Check Date Availability</span>
              </button>

              <a
                href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20book%20${encodeURIComponent(artist.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Instant WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: Bio, Setlist, Rider & Related */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio */}
            <div className="p-8 rounded-3xl glass-panel border border-white/5">
              <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Biography & Performance Heritage</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {artist.bio}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {artist.genres.map((genre, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold border border-amber-500/20"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Popular Tracks & Setlist */}
            <div className="p-8 rounded-3xl glass-panel border border-white/5">
              <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Disc className="w-4 h-4" />
                  <span>Popular Concert Setlist</span>
                </span>
                <span className="text-xs text-zinc-500 font-normal">Live Favorites</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {artist.sampleTracks.map((track, i) => {
                  const isPlaying = playingTrackIndex === i;
                  return (
                    <div
                      key={i}
                      onClick={() => setPlayingTrackIndex(isPlaying ? null : i)}
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isPlaying
                          ? "bg-amber-500/20 border-amber-400 text-white shadow-md"
                          : "bg-white/5 border-white/5 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center">
                          {i + 1}
                        </div>
                        <span className="text-xs font-bold">{track}</span>
                      </div>
                      <Volume2 className={`w-4 h-4 ${isPlaying ? "text-amber-400 animate-pulse" : "text-zinc-500"}`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Awards & Honors */}
            {artist.awards && artist.awards.length > 0 && (
              <div className="p-8 rounded-3xl glass-panel border border-white/5">
                <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span>Honors, Accolades & National Awards</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {artist.awards.map((award, i) => (
                    <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-200">
                      <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Rider & Production Specs */}
            {artist.riderRequirements && (
              <div className="p-8 rounded-3xl glass-panel border border-white/5">
                <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Technical Stage & Sound Rider Requirements</span>
                </h2>
                <div className="space-y-2.5">
                  {artist.riderRequirements.map((req, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Artists */}
            {relatedArtists.length > 0 && (
              <div className="p-8 rounded-3xl glass-panel border border-white/5">
                <h2 className="text-lg font-bold text-white mb-6">
                  Similar Artists in <span className="text-amber-400">{artist.category}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedArtists.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/artist/${rel.slug}`}
                      className="p-3 rounded-2xl bg-white/5 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/30 transition-all text-center group"
                    >
                      <div className="w-16 h-16 rounded-full mx-auto mb-2 overflow-hidden border border-amber-500/30 bg-zinc-950">
                        <img
                          src={rel.image}
                          alt={rel.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                          }}
                        />
                      </div>
                      <h4 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">
                        {rel.name}
                      </h4>
                      <span className="text-[10px] text-zinc-400">{rel.category}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer onOpenBookingModal={() => setBookingModalOpen(true)} />

      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          initialArtistName={artist.name}
        />
      )}

      <FloatingConcierge onOpenBookingModal={() => setBookingModalOpen(true)} />
    </main>
  );
}
