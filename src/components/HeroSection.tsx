"use client";

import React, { useState, useEffect } from "react";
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
  Volume2, 
  ShieldCheck,
  Flame,
  Award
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

  // Top featured artists for hero slider
  const featuredSlides: Artist[] = ARTISTS.slice(0, 5);

  // Auto slide rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredSlides.length]);

  const activeArtist = featuredSlides[currentSlide];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredSlides.length) % featuredSlides.length);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-6 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#07080b]">
      {/* Dynamic Background Glow changing according to slide */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-500/10 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-yellow-600/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* Top Header Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-lg shadow-amber-950/40">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Pakistan&apos;s Premier Online Artist Management & Live Booking Portal</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 hidden sm:inline"></span>
            <span className="text-zinc-400 hidden sm:inline">500+ Verified Talents</span>
          </div>

          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Live Booking Desk Open
            </span>
          </div>
        </div>

        {/* Hero Split Grid: Left Copy & Search | Right Live Artist Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (6 Cols): Headline, Value Prop & Live Search */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Book Pakistan&apos;s <br />
              <span className="gold-gradient-text">Top Celebrities & Artists</span> For Your Events
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Directly book legendary singers, Qawwals, stand-up comedians, live bands, and celebrity anchors with verified management pricing, formal contracts, and full sound production.
            </p>

            {/* Quick Search & Category Selector Bar */}
            <div className="p-3 rounded-2xl glass-panel border border-amber-500/30 shadow-2xl space-y-3">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search artist (e.g. Atif Aslam, Rahat, Abida...)"
                    className="w-full pl-10 pr-3 py-3 bg-black/60 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 border border-white/10 focus:border-amber-500 focus:outline-none"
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
                  className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 transition-all flex-shrink-0"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Quick Jump Badges */}
              <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-zinc-400 pt-1">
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

            {/* Quick CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenBookingModal()}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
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

          {/* Right Column (6 Cols): Interactive Artist Spotlight Slider Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/40 shadow-2xl bg-zinc-950 group">
              {/* Slide Image */}
              <div className="relative h-[380px] sm:h-[460px] w-full">
                <img
                  src={activeArtist.image}
                  alt={activeArtist.name}
                  className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                  }}
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07080b]/40 via-transparent to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-bold text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                    Verified Spotlight Artist
                  </span>

                  <div className="flex items-center gap-1 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-amber-300">{activeArtist.rating}</span>
                  </div>
                </div>

                {/* Slider Navigation Arrows */}
                <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 flex justify-between pointer-events-none">
                  <button
                    onClick={handlePrevSlide}
                    className="p-2.5 rounded-full bg-black/70 hover:bg-amber-500 hover:text-zinc-950 text-white border border-white/20 transition-all pointer-events-auto cursor-pointer"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNextSlide}
                    className="p-2.5 rounded-full bg-black/70 hover:bg-amber-500 hover:text-zinc-950 text-white border border-white/20 transition-all pointer-events-auto cursor-pointer"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Bottom Artist Information Overlay */}
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-950/90 text-amber-300 text-[11px] font-bold border border-amber-500/40">
                      {activeArtist.category}
                    </span>
                    <span className="text-xs text-zinc-300 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      {activeArtist.eventsCount} Live Shows
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                    {activeArtist.name}
                  </h3>

                  <p className="text-xs text-zinc-300 line-clamp-1 mb-4">
                    {activeArtist.tagline}
                  </p>

                  {/* Actions inside slide */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/artist/${activeArtist.slug}`}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/10 text-center transition-all"
                    >
                      View Dedicated Profile
                    </Link>

                    <button
                      onClick={() => onOpenBookingModal(activeArtist.name)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book {activeArtist.name.split(" ")[0]}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Dots Indicator */}
              <div className="p-3 bg-black/90 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {featuredSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentSlide
                          ? "w-8 bg-amber-400"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="text-[11px] text-zinc-400">
                  Slide <strong>{currentSlide + 1}</strong> of {featuredSlides.length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {SITE_INFO.stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-2xl glass-panel border border-white/5 text-left"
            >
              <div className="text-2xl sm:text-3xl font-extrabold gold-gradient-text mb-0.5">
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
