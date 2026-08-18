"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Star, 
  Sparkles, 
  Calendar, 
  MapPin, 
  Music, 
  Volume2, 
  CheckCircle, 
  Search, 
  SlidersHorizontal,
  Flame,
  Award,
  ArrowRight
} from "lucide-react";
import { Artist, ARTISTS, CATEGORIES, SITE_INFO } from "@/data/fankarData";

interface ArtistRosterProps {
  searchQuery: string;
  selectedCategory: string;
  onSearchChange: (query: string) => void;
  onCategorySelect: (category: string) => void;
  onSelectArtistDetails: (artist: Artist) => void;
  onOpenBookingModal: (artistName?: string) => void;
}

export default function ArtistRoster({
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategorySelect,
  onSelectArtistDetails,
  onOpenBookingModal,
}: ArtistRosterProps) {
  const [playingArtistId, setPlayingArtistId] = useState<string | null>(null);
  const [activeFilterTab, setActiveFilterTab] = useState<string>("all");

  const filteredArtists = useMemo(() => {
    return ARTISTS.filter((artist) => {
      // Search match
      const matchSearch =
        searchQuery === "" ||
        artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
        artist.city.toLowerCase().includes(searchQuery.toLowerCase());

      // Category match
      let matchCategory = true;
      if (selectedCategory !== "all") {
        const catObj = CATEGORIES.find((c) => c.slug === selectedCategory);
        if (catObj) {
          const mainMatch = artist.category.toLowerCase().includes(catObj.name.toLowerCase());
          const secMatch = artist.secondaryCategory ? artist.secondaryCategory.toLowerCase().includes(catObj.name.toLowerCase()) : false;
          matchCategory = mainMatch || secMatch;
        }
      }

      // Quick filter tabs
      let matchTab = true;
      if (activeFilterTab === "trending") {
        matchTab = !!artist.isTrending;
      } else if (activeFilterTab === "top") {
        matchTab = !!artist.isTopPerformer;
      }

      return matchSearch && matchCategory && matchTab;
    });
  }, [searchQuery, selectedCategory, activeFilterTab]);

  const toggleSoundPreview = (artistId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (playingArtistId === artistId) {
      setPlayingArtistId(null);
    } else {
      setPlayingArtistId(artistId);
    }
  };

  return (
    <section id="artists" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090a0f] relative border-t border-white/5">
      {/* Ambient background glows */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-yellow-500/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Best Artists of the Week & Roster</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="gold-gradient-text">Artist Roster</span>
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            Verified celebrity profiles, performance stats, live audio previews, and instant booking availability.
          </p>
        </div>

        {/* Filter & Search Control Toolbar */}
        <div className="p-4 sm:p-5 rounded-2xl glass-panel border border-white/10 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Quick Filter Tabs */}
          <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
            <button
              onClick={() => setActiveFilterTab("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeFilterTab === "all"
                  ? "bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/20"
                  : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              All Talents ({ARTISTS.length})
            </button>
            <button
              onClick={() => setActiveFilterTab("trending")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeFilterTab === "trending"
                  ? "bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/20"
                  : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              Trending Now
            </button>
            <button
              onClick={() => setActiveFilterTab("top")}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeFilterTab === "top"
                  ? "bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/20"
                  : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Top Celebrities
            </button>
          </div>

          {/* Active Category Tag & Reset */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {selectedCategory !== "all" && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 text-xs border border-amber-500/40">
                <span>Category: <strong>{selectedCategory}</strong></span>
                <button
                  onClick={() => onCategorySelect("all")}
                  className="text-amber-400 hover:text-white ml-1 font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}
            <span className="text-xs text-zinc-400">
              Showing <strong>{filteredArtists.length}</strong> of {ARTISTS.length} Artists
            </span>
          </div>
        </div>

        {/* Artists Grid */}
        {filteredArtists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArtists.map((artist) => {
              const isPlaying = playingArtistId === artist.id;
              return (
                <div
                  key={artist.id}
                  className="group relative rounded-2xl glass-panel glass-panel-hover overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Image & Badge Container */}
                  <div className="relative h-72 w-full bg-zinc-950 overflow-hidden">
                    <Link href={`/artist/${artist.slug}`} className="block w-full h-full">
                      <img
                        src={artist.image}
                        alt={`Book ${artist.name} in Pakistan - Fankar Online`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                        }}
                      />
                    </Link>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/30 to-transparent pointer-events-none" />

                    {/* Verified & Trending Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-semibold text-amber-400 border border-amber-500/30 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-400" />
                        Verified
                      </span>

                      {artist.isTrending && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/90 text-zinc-950 text-[10px] font-extrabold uppercase tracking-wide flex items-center gap-1 shadow-lg">
                          <Flame className="w-3.5 h-3.5" />
                          Trending
                        </span>
                      )}
                    </div>

                    {/* Audio Preview Waveform Simulation Button */}
                    <div className="absolute bottom-3 right-3 z-10">
                      <button
                        type="button"
                        onClick={(e) => toggleSoundPreview(artist.id, e)}
                        className={`p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer flex items-center gap-1.5 ${
                          isPlaying
                            ? "bg-amber-400 text-zinc-950 border-amber-300 shadow-lg shadow-amber-500/40"
                            : "bg-black/60 text-zinc-300 border-white/20 hover:text-amber-400 hover:border-amber-400/50"
                        }`}
                        title="Sample Audio Preview"
                      >
                        <Volume2 className="w-4 h-4" />
                        {isPlaying ? (
                          <div className="flex items-end gap-0.5 h-3 px-0.5">
                            <span className="w-1 bg-zinc-950 rounded-full wave-bar"></span>
                            <span className="w-1 bg-zinc-950 rounded-full wave-bar"></span>
                            <span className="w-1 bg-zinc-950 rounded-full wave-bar"></span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-semibold pr-1">Audio</span>
                        )}
                      </button>
                    </div>

                    {/* Category Pill on Image Bottom Left */}
                    <div className="absolute bottom-3 left-3 pointer-events-none">
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-950/80 backdrop-blur-md text-[11px] font-medium text-amber-300 border border-amber-500/30">
                        {artist.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name & Rating */}
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <Link href={`/artist/${artist.slug}`} className="hover:underline">
                          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                            {artist.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 flex-shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold text-amber-300">{artist.rating}</span>
                        </div>
                      </div>

                      {/* Tagline */}
                      <p className="text-xs text-zinc-400 line-clamp-1 mb-3">
                        {artist.tagline}
                      </p>

                      {/* Genre Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {artist.genres.slice(0, 3).map((genre, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-medium text-zinc-300"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Stats & Booking Action */}
                    <div className="pt-4 border-t border-white/5">
                      <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-amber-400/80" />
                          {artist.eventsCount} Shows Done
                        </span>
                        <span className="flex items-center gap-1 text-emerald-400 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                          {artist.availability}
                        </span>
                      </div>

                      {/* Action Buttons: Direct Profile Link + Direct Booking Modal */}
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href={`/artist/${artist.slug}`}
                          className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-200 border border-white/10 hover:border-amber-500/30 transition-all text-center flex items-center justify-center"
                        >
                          View Bio
                        </Link>

                        <button
                          type="button"
                          onClick={() => onOpenBookingModal(artist.name)}
                          className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-xs font-bold text-zinc-950 shadow-md shadow-amber-500/20 transition-all text-center cursor-pointer flex items-center justify-center gap-1"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl glass-panel border border-white/10 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No Artists Found</h3>
            <p className="text-sm text-zinc-400 mb-6">
              We couldn&apos;t find any artists matching &ldquo;{searchQuery}&rdquo;. Try searching for a different name, genre or reset the filters.
            </p>
            <button
              onClick={() => {
                onSearchChange("");
                onCategorySelect("all");
              }}
              className="px-6 py-2.5 bg-amber-400 text-zinc-950 font-bold rounded-xl text-sm cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
