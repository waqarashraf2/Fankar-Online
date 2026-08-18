"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ArtistDetailModal from "@/components/ArtistDetailModal";
import BookingWizardModal from "@/components/BookingWizardModal";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import { ARTISTS, CATEGORIES, EVENT_HIGHLIGHTS, NEWS_POSTS, Artist } from "@/data/fankarData";
import { 
  Sparkles, 
  ArrowRight, 
  Star, 
  CheckCircle, 
  Calendar, 
  Music, 
  Mic2, 
  Flame, 
  ShieldCheck, 
  FileCheck2, 
  Volume2, 
  Layers, 
  Trophy, 
  Newspaper,
  MapPin,
  Sliders,
  ChevronRight,
  TrendingUp
} from "lucide-react";

export default function Home() {
  const [selectedArtistForDetails, setSelectedArtistForDetails] = useState<Artist | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedArtistName, setPreselectedArtistName] = useState("");
  const [activeTrendingTab, setActiveTrendingTab] = useState("all");

  const handleOpenBookingModal = (artistName?: string) => {
    if (artistName) {
      setPreselectedArtistName(artistName);
    }
    setBookingModalOpen(true);
  };

  // Curated top trending artists for homepage showcase
  const trendingFiltered = ARTISTS.filter((artist) => {
    if (activeTrendingTab === "all") return true;
    if (activeTrendingTab === "singers") return artist.category.toLowerCase().includes("singer");
    if (activeTrendingTab === "qawwali") return artist.category.toLowerCase().includes("qawwali") || artist.category.toLowerCase().includes("sufi");
    if (activeTrendingTab === "comedians") return artist.category.toLowerCase().includes("comedian") || artist.category.toLowerCase().includes("stand-up");
    if (activeTrendingTab === "bands") return artist.category.toLowerCase().includes("band");
    return true;
  }).slice(0, 8);

  // Top 8 popular categories for homepage preview
  const topCategories = CATEGORIES.slice(0, 8);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      {/* Navigation Header */}
      <Navbar
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* Upgraded Hero Section with Mobile-First Spotlight Card Slider */}
      <HeroSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 
        SECTION 1: Curated Trending Artists Spotlight 
        Clean, high-converting showcase linking to dedicated /artists and /artist/[slug] pages
      */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#07080b] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Trending This Season</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Pakistan&apos;s Most Requested <span className="gold-gradient-text">Headliners</span>
              </h2>
              <p className="text-zinc-400 mt-1.5 text-xs sm:text-sm max-w-xl">
                Direct booking access with transparent fee structures and technical rider coordination.
              </p>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
              {[
                { id: "all", label: "All Headliners" },
                { id: "singers", label: "Singers" },
                { id: "qawwali", label: "Qawwali & Sufi" },
                { id: "comedians", label: "Comedians" },
                { id: "bands", label: "Bands" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTrendingTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeTrendingTab === tab.id
                      ? "bg-amber-400 text-zinc-950 font-bold shadow-md shadow-amber-500/20"
                      : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 8-Card Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trendingFiltered.map((artist) => (
              <div
                key={artist.id}
                className="rounded-2xl glass-panel glass-panel-hover overflow-hidden border border-white/5 flex flex-col justify-between group transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative h-60 w-full overflow-hidden bg-zinc-950">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-bold text-amber-400 border border-amber-500/30 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-amber-400" />
                      Verified
                    </span>
                    <div className="flex items-center gap-1 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded-full border border-amber-500/30 text-[10px] text-amber-300 font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {artist.rating}
                    </div>
                  </div>

                  <div className="absolute bottom-2 left-3 right-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {artist.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                      {artist.name}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                      {artist.tagline}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-500 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-zinc-400" /> {artist.city}
                      </span>
                      <span>•</span>
                      <span>{artist.eventsCount} Live Shows</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/5">
                    <Link
                      href={`/artist/${artist.slug}`}
                      className="py-2 px-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-[11px] font-semibold text-center transition-colors flex items-center justify-center gap-1"
                    >
                      <span>Profile</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <button
                      onClick={() => handleOpenBookingModal(artist.name)}
                      className="py-2 px-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold text-[11px] text-center shadow-md cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-1"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Book Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Direct CTA to full artists page for SEO and browsing */}
          <div className="text-center mt-10">
            <Link
              href="/artists"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 hover:bg-amber-500/10 border border-amber-500/30 hover:border-amber-500/60 text-white hover:text-amber-300 font-bold text-sm transition-all shadow-xl group"
            >
              <span>Explore All 500+ Verified Artists in Pakistan</span>
              <ArrowRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 
        SECTION 2: Popular Categories & Genres Gateway
        Links to dedicated /artist-category/[slug] pages for SEO keyword targeting
      */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950/60 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
                <Layers className="w-4 h-4" />
                <span>Genres & Specialties</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Explore Talent by <span className="gold-gradient-text">Category</span>
              </h2>
              <p className="text-zinc-400 mt-1 text-xs sm:text-sm max-w-xl">
                Dedicated specialized rosters covering all musical, comedy, and hosting traditions of Pakistan.
              </p>
            </div>

            <Link
              href="/artists"
              className="text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors"
            >
              <span>View All 24 Genres</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {topCategories.map((category) => (
              <Link
                key={category.id}
                href={`/artist-category/${category.slug}`}
                className="p-5 rounded-2xl glass-panel glass-panel-hover border border-white/5 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Music className="w-5 h-5 text-amber-400" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-amber-400/90 font-semibold">
                  <span>{category.count}+ Artists</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 
        SECTION 3: Production, Sound & Event Services Banner
        Links to dedicated /services page
      */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#07080b] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl glass-panel border border-amber-500/30 p-6 sm:p-10 relative overflow-hidden bg-gradient-to-r from-amber-950/40 via-zinc-950 to-zinc-950">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[130px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Turnkey Technical Rider Fulfillment</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Concert Sound, Intelligent Stage Lighting & <span className="gold-gradient-text">Curved LED Screens</span>
                </h2>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl">
                  We don&apos;t just book the artist — we engineer the entire stage experience with Line Array concert sound systems (L-Acoustics, JBL VTX), computerized moving heads, and high-definition stage visuals.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/services"
                    className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl text-xs sm:text-sm shadow-md hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <span>Explore All Production Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleOpenBookingModal()}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/10 transition-colors"
                  >
                    Request Technical Quote
                  </button>
                </div>
              </div>

              {/* 3 Quick Pillar Cards */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {[
                  { title: "Concert Sound & Line Arrays", desc: "JBL & L-Acoustics systems with certified digital mixers and live sound engineers." },
                  { title: "Stage Lighting & Visual FX", desc: "Intelligent DMX moving heads, beam fixtures, haze/fog machines, cold sparklers." },
                  { title: "High-Definition LED Video Walls", desc: "P2.6 & P3.9 indoor and outdoor ultra-bright curved LED video screens." }
                ].map((service, sIdx) => (
                  <div key={sIdx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 flex-shrink-0">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{service.title}</h4>
                      <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 
        SECTION 4: Trust & Transparency Roadmap (How We Work preview)
        Links to dedicated /how-we-work page
      */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-zinc-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Artist Management</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Booking Made <span className="gold-gradient-text">Simple & Secure</span>
            </h2>
            <p className="text-zinc-400 mt-2 text-xs sm:text-sm">
              Our 4-step escrow-secured contracting process eliminates all third-party middlemen.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Select & Request", desc: "Choose your preferred celebrity from our 500+ roster or consult our talent desk for tailored recommendations." },
              { step: "02", title: "Official Quote", desc: "Receive transparent fee schedules, rider parameters, and date lock availability within 2 business hours." },
              { step: "03", title: "Formal Contract", desc: "Sign legally binding talent agreements with safe escrow payment milestones protecting both parties." },
              { step: "04", title: "Flawless Execution", desc: "Our dedicated on-ground production supervisors manage stage entry, sound checks, and artist hospitality." }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl glass-panel border border-white/5 relative group hover:border-amber-500/30 transition-all">
                <div className="text-3xl font-black text-amber-400/20 group-hover:text-amber-400/40 transition-colors mb-3">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 underline underline-offset-4 transition-colors"
            >
              <span>Read Full Booking Roadmap & Escrow Payment Terms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 
        SECTION 5: Past Events & News Preview Cards
        Links to /past-events and /news
      */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#07080b] border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Past Events (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-bold uppercase tracking-wider">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Grand Galas & Concerts</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Recent Event Highlights</h3>
              </div>
              <Link href="/past-events" className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1">
                <span>View Gallery</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {EVENT_HIGHLIGHTS.slice(0, 2).map((event) => (
                <div key={event.id} className="p-4 rounded-2xl glass-panel border border-white/5 flex gap-4 items-center group">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-zinc-950 flex-shrink-0">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-400">{event.tag} • {event.date}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">{event.title}</h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Latest News & Press (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-bold uppercase tracking-wider">
                  <Newspaper className="w-3.5 h-3.5" />
                  <span>Music Industry News</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">Latest Artist Updates</h3>
              </div>
              <Link href="/news" className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1">
                <span>All Articles</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {NEWS_POSTS.slice(0, 2).map((post) => (
                <Link key={post.id} href={`/news/${post.slug}`} className="p-4 rounded-2xl glass-panel border border-white/5 flex gap-4 items-center group block">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-zinc-950 flex-shrink-0">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-400">{post.category} • {post.date}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">{post.title}</h4>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Footer */}
      <Footer
        onCategorySelect={() => {}}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* Artist Profile Preview Modal */}
      {selectedArtistForDetails && (
        <ArtistDetailModal
          artist={selectedArtistForDetails}
          onClose={() => setSelectedArtistForDetails(null)}
          onBookArtist={(name) => {
            setSelectedArtistForDetails(null);
            handleOpenBookingModal(name);
          }}
        />
      )}

      {/* Interactive Booking Wizard Modal */}
      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          initialArtistName={preselectedArtistName}
        />
      )}

      {/* Floating Talent Concierge Button */}
      <FloatingConcierge onOpenBookingModal={() => handleOpenBookingModal()} />
    </main>
  );
}
