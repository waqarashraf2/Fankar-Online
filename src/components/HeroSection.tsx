"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  Search, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  CheckCircle, 
  Play, 
  Pause,
  Volume2, 
  ShieldCheck,
  Flame,
  Award,
  Music2,
  TrendingUp,
  MapPin,
  CheckCircle2,
  Zap
} from "lucide-react";
import { SITE_INFO, CATEGORIES, ARTISTS, Artist } from "@/data/fankarData";

interface HeroSectionProps {
  onOpenBookingModal: (artistName?: string) => void;
}

export default function HeroSection({
  onOpenBookingModal,
}: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Top 6 headline spotlight artists
  const spotlightArtists: Artist[] = ARTISTS.slice(0, 6);

  // Auto-slide rotation with pause on hover
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % spotlightArtists.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [spotlightArtists.length, isHovered]);

  const activeArtist = spotlightArtists[currentSlide];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % spotlightArtists.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + spotlightArtists.length) % spotlightArtists.length);
  };

  // Touch Swipe Handlers for mobile gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNextSlide();
    } else if (diff < -45) {
      handlePrevSlide();
    }
    setTouchStartX(null);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-4 sm:pt-6 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#07080b]">
      {/* Dynamic Background Glow changing according to slide */}
      <div className="absolute top-1/6 left-1/4 w-[350px] sm:w-[650px] h-[350px] sm:h-[650px] bg-amber-500/10 blur-[140px] sm:blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-yellow-600/10 blur-[130px] sm:blur-[160px] pointer-events-none rounded-full" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* Top Header Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 pt-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] sm:text-xs font-semibold shadow-lg shadow-amber-950/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Pakistan&apos;s #1 Online Artist Booking & Management Portal</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 hidden sm:inline"></span>
            <span className="text-zinc-400 hidden sm:inline">500+ Verified Artists</span>
          </div>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Booking Desk Open
            </span>
          </div>
        </div>

        {/* 
          Hero Layout:
          MOBILE: Visual Interactive Card Slider is on top (order-1), copy & search below (order-2).
          DESKTOP (lg): Left column copy/search (lg:order-1), Right column interactive slider (lg:order-2).
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* 
            SLIDER SHOWCASE:
            order-1 on Mobile (moves on top), lg:order-2 on Desktop (right column)
          */}
          <div 
            className="order-1 lg:order-2 lg:col-span-6 w-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Main Interactive Spotlight Card */}
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/40 shadow-2xl bg-zinc-950/90 group transition-all duration-300">
              
              {/* Image & Overlay Container */}
              <div className="relative h-[320px] xs:h-[380px] sm:h-[450px] lg:h-[460px] w-full overflow-hidden">
                <img
                  key={activeArtist.id}
                  src={activeArtist.image}
                  alt={activeArtist.name}
                  className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 animate-fade-in"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                  }}
                />

                {/* Dark Gradient overlays for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07080b]/50 via-transparent to-transparent" />

                {/* Top Badges & Live Status */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-10 gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[11px] sm:text-xs font-bold text-amber-400 border border-amber-500/40 flex items-center gap-1.5 shadow-md">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                    Verified Spotlight
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Simulated Live Audio Sample Button */}
                    <button
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className={`px-2.5 py-1 rounded-full backdrop-blur-md text-[11px] font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                        isPlayingAudio 
                          ? "bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/30" 
                          : "bg-black/80 text-zinc-300 border-white/20 hover:border-amber-400 hover:text-white"
                      }`}
                      title="Preview Performance Audio"
                    >
                      {isPlayingAudio ? (
                        <>
                          <Pause className="w-3 h-3 fill-zinc-950" />
                          <span className="flex items-end gap-0.5 h-3">
                            <span className="w-0.5 bg-zinc-950 wave-bar"></span>
                            <span className="w-0.5 bg-zinc-950 wave-bar"></span>
                            <span className="w-0.5 bg-zinc-950 wave-bar"></span>
                          </span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="hidden xs:inline">Preview Sample</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-amber-300">{activeArtist.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Left / Right Slider Navigation Buttons */}
                <div className="absolute top-1/2 -translate-y-1/2 left-2 right-2 sm:left-3 sm:right-3 flex justify-between pointer-events-none z-10">
                  <button
                    onClick={handlePrevSlide}
                    className="p-2 sm:p-2.5 rounded-full bg-black/70 hover:bg-amber-400 hover:text-zinc-950 text-white border border-white/20 transition-all pointer-events-auto cursor-pointer shadow-lg active:scale-95"
                    aria-label="Previous Spotlight Artist"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <button
                    onClick={handleNextSlide}
                    className="p-2 sm:p-2.5 rounded-full bg-black/70 hover:bg-amber-400 hover:text-zinc-950 text-white border border-white/20 transition-all pointer-events-auto cursor-pointer shadow-lg active:scale-95"
                    aria-label="Next Spotlight Artist"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                {/* Bottom Artist Information Overlay */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-5 right-3 sm:right-5 z-10">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-500/40">
                      {activeArtist.category}
                    </span>
                    <span className="text-[11px] sm:text-xs text-zinc-300 flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-md">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      {activeArtist.city}
                    </span>
                    <span className="text-[11px] sm:text-xs text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                      <Zap className="w-3 h-3" />
                      {activeArtist.eventsCount} Live Shows
                    </span>
                  </div>

                  <h3 className="text-xl xs:text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
                    {activeArtist.name}
                  </h3>

                  <p className="text-xs text-zinc-300 line-clamp-1 mb-3 drop-shadow">
                    {activeArtist.tagline}
                  </p>

                  {/* Actions inside active slide */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <Link
                      href={`/artist/${activeArtist.slug}`}
                      className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] sm:text-xs font-bold text-white border border-white/15 text-center transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Full Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => onOpenBookingModal(activeArtist.name)}
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-extrabold text-[11px] sm:text-xs shadow-lg shadow-amber-500/25 flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book {activeArtist.name.split(" ")[0]}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Bottom Selector Strip with Artist Avatars */}
              <div className="p-2 sm:p-2.5 bg-black/95 border-t border-white/10 flex items-center justify-between gap-1 overflow-x-auto">
                <div className="flex items-center gap-1.5 w-full justify-between">
                  {spotlightArtists.map((artist, idx) => {
                    const isSelected = idx === currentSlide;
                    return (
                      <button
                        key={artist.id}
                        onClick={() => setCurrentSlide(idx)}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all text-left cursor-pointer flex-shrink-0 ${
                          isSelected
                            ? "bg-amber-500/20 border border-amber-500 text-amber-300"
                            : "bg-white/5 border border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/10"
                        }`}
                        title={artist.name}
                      >
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span className="text-[10px] sm:text-xs font-semibold hidden md:inline truncate max-w-[70px]">
                          {artist.name.split(" ")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Micro swipe hint for mobile */}
            <div className="flex items-center justify-center gap-2 mt-2 text-[10px] text-zinc-400 sm:hidden">
              <span>← Swipe left/right to browse spotlight artists →</span>
            </div>
          </div>

          {/* 
            HEADLINE & SEARCH COLUMN:
            order-2 on Mobile (below spotlight visual), lg:order-1 on Desktop (left column)
          */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Book Pakistan&apos;s <br className="hidden sm:inline" />
              <span className="gold-gradient-text">Top Celebrities & Artists</span> For Your Events
            </h1>

            <p className="text-xs sm:text-base text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Directly book legendary singers, Qawwals, stand-up comedians, live bands, and celebrity anchors with verified management pricing, formal contracts, and full sound production.
            </p>

            {/* Quick Search & Category Selector Bar */}
            <div className="p-3 sm:p-3.5 rounded-2xl glass-panel border border-amber-500/30 shadow-2xl space-y-3">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search artist (e.g. Atif Aslam, Rahat, Abida...)"
                    className="w-full pl-10 pr-3 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 border border-white/10 focus:border-amber-500 focus:outline-none transition-all"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-44 px-3 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-zinc-200 border border-white/10 focus:border-amber-500 focus:outline-none"
                >
                  <option value="all">All 24 Genres</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.slug} className="bg-[#0b0c10]">
                      {c.name}
                    </option>
                  ))}
                </select>

                <Link
                  href={selectedCategory !== "all" ? `/artist-category/${selectedCategory}` : `/artists?q=${encodeURIComponent(searchQuery)}`}
                  className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 transition-all flex-shrink-0"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Quick Jump Badges */}
              <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-zinc-400 pt-1 justify-center lg:justify-start">
                <span className="text-amber-400 font-semibold flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-500" /> Trending:
                </span>
                {["Atif Aslam", "Rahat Fateh Ali Khan", "Abida Parveen", "Kaifi Khalil", "Hadiqa Kiani"].map((name) => {
                  const matched = ARTISTS.find(a => a.name.includes(name));
                  return (
                    <Link
                      key={name}
                      href={matched ? `/artist/${matched.slug}` : `/artists`}
                      className="px-2.5 py-0.5 rounded-full bg-white/5 hover:bg-amber-500/20 text-zinc-300 hover:text-amber-300 border border-white/5 transition-colors"
                    >
                      {name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quick Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
              <button
                onClick={() => onOpenBookingModal()}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/25 hover:scale-105 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book An Artist</span>
              </button>

              <Link
                href="/artists"
                className="w-full sm:w-auto px-6 py-3.5 glass-panel glass-panel-hover text-zinc-200 hover:text-amber-300 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <span>Browse All 500+ Artists</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Key Metrics Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-12">
          {SITE_INFO.stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-3.5 sm:p-4 rounded-2xl glass-panel border border-white/5 text-left group hover:border-amber-500/30 transition-colors"
            >
              <div className="text-xl sm:text-3xl font-extrabold gold-gradient-text mb-0.5">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-white">{stat.label}</div>
              <div className="text-[10px] text-zinc-400">{stat.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
