"use client";

import React from "react";
import { 
  X, 
  Star, 
  Sparkles, 
  CheckCircle, 
  MapPin, 
  Calendar, 
  Music, 
  Disc, 
  Play, 
  Volume2, 
  ShieldCheck, 
  ArrowRight,
  Phone
} from "lucide-react";
import { Artist, SITE_INFO } from "@/data/fankarData";

interface ArtistDetailModalProps {
  artist: Artist | null;
  onClose: () => void;
  onBookArtist: (artistName: string) => void;
}

export default function ArtistDetailModal({
  artist,
  onClose,
  onBookArtist,
}: ArtistDetailModalProps) {
  if (!artist) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-amber-500/30 shadow-2xl bg-[#090a0f] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Profile */}
        <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-white/10">
          <div className="relative w-full sm:w-48 h-56 sm:h-52 rounded-2xl overflow-hidden bg-zinc-950 flex-shrink-0 border border-amber-500/30">
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
              }}
            />
            <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/80 text-[10px] font-bold text-amber-400 border border-amber-500/30">
              {artist.category}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                <CheckCircle className="w-3.5 h-3.5" />
                Verified Exclusive Profile
              </span>
              <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-amber-300">{artist.rating} / 5.0</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {artist.name}
            </h2>

            <p className="text-sm text-amber-300/80 font-medium mb-3">
              {artist.tagline}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-zinc-400 mb-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <span className="text-zinc-500 block text-[10px]">Location</span>
                <span className="text-zinc-200 font-semibold">{artist.city}</span>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <span className="text-zinc-500 block text-[10px]">Concerts & Shows</span>
                <span className="text-zinc-200 font-semibold">{artist.eventsCount}</span>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5 col-span-2 sm:col-span-1">
                <span className="text-zinc-500 block text-[10px]">Status</span>
                <span className="text-emerald-400 font-semibold">{artist.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Biography */}
        <div className="py-6 border-b border-white/10">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-2">
            Artist Biography & Performance Style
          </h3>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {artist.bio}
          </p>

          {/* Genres */}
          <div className="mt-4 flex flex-wrap gap-2">
            {artist.genres.map((g, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-medium border border-amber-500/20"
              >
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Popular Tracks & Repertoire */}
        <div className="py-6 border-b border-white/10">
          <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center justify-between">
            <span>Popular Songs & Signature Repertoire</span>
            <span className="text-xs text-zinc-500 font-normal">Live Concert Setlist</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {artist.sampleTracks.map((track, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/20 transition-all text-xs text-zinc-200"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px]">
                    {i + 1}
                  </div>
                  <span className="font-semibold">{track}</span>
                </div>
                <Volume2 className="w-3.5 h-3.5 text-amber-400/70" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Booking Action */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs text-zinc-400">Pricing & Availability:</div>
            <div className="text-base font-bold text-white">Direct Management Rates</div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20book%20${encodeURIComponent(artist.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-zinc-200 text-center flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onBookArtist(artist.name);
              }}
              className="flex-1 sm:flex-initial px-8 py-3 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book {artist.name.split(" ")[0]} Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
