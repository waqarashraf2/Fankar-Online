"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import ArtistDetailModal from "@/components/ArtistDetailModal";
import BookingWizardModal from "@/components/BookingWizardModal";
import { Artist, Category, SITE_INFO } from "@/data/fankarData";
import { 
  Star, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  ArrowRight,
  ArrowLeft,
  Search
} from "lucide-react";
import Link from "next/link";

interface CategoryClientProps {
  category: Category | undefined;
  artists: Artist[];
  categoryTitle: string;
  categoryDesc: string;
}

export default function CategoryClient({
  category,
  artists,
  categoryTitle,
  categoryDesc,
}: CategoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArtistForDetails, setSelectedArtistForDetails] = useState<Artist | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedArtistName, setPreselectedArtistName] = useState("");

  const filteredArtists = artists.filter((artist) => {
    return (
      searchQuery === "" ||
      artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const handleOpenBookingModal = (artistName?: string) => {
    if (artistName) setPreselectedArtistName(artistName);
    setBookingModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={handleOpenBookingModal} />

      {/* Header Banner */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/25 to-[#07080b]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mb-3">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/artists" className="hover:underline">Categories</Link>
            <span>/</span>
            <span className="text-zinc-400">{categoryTitle}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {categoryTitle} <span className="gold-gradient-text">in Pakistan</span>
              </h1>
              <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
                {categoryDesc}
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${categoryTitle}...`}
                className="w-full pl-10 pr-4 py-2.5 bg-black/60 rounded-xl text-xs sm:text-sm text-white border border-white/10 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Artists Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-6 flex items-center justify-between text-xs text-zinc-400">
          <span>Showing <strong>{filteredArtists.length}</strong> Artists in <strong>{categoryTitle}</strong></span>
          <Link href="/artists" className="text-amber-400 hover:underline flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Categories</span>
          </Link>
        </div>

        {filteredArtists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArtists.map((artist) => (
              <div
                key={artist.id}
                className="group relative rounded-2xl glass-panel glass-panel-hover overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-72 w-full bg-zinc-950 overflow-hidden">
                  <Link href={`/artist/${artist.slug}`} className="block w-full h-full">
                    <img
                      src={artist.image}
                      alt={`Book ${artist.name} in Pakistan`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = SITE_INFO.logoAlt;
                      }}
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/30 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-semibold text-amber-400 border border-amber-500/30 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-amber-400" />
                    Verified
                  </div>
                  <div className="absolute bottom-3 left-3 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-950/80 backdrop-blur-md text-[11px] font-medium text-amber-300 border border-amber-500/30">
                      {artist.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <Link href={`/artist/${artist.slug}`} className="hover:underline">
                        <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                          {artist.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 flex-shrink-0">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-amber-300">{artist.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 line-clamp-1 mb-3">
                      {artist.tagline}
                    </p>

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

                  <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                    <Link
                      href={`/artist/${artist.slug}`}
                      className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-200 border border-white/10 text-center flex items-center justify-center"
                    >
                      Dedicated Bio
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleOpenBookingModal(artist.name)}
                      className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-xs font-bold text-zinc-950 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl glass-panel border border-white/10 max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">No Artists Found in this Category</h3>
            <p className="text-sm text-zinc-400 mb-6">
              Our artist catalog is updated daily. You can still submit an express inquiry to book any artist in this genre.
            </p>
            <button
              onClick={() => handleOpenBookingModal()}
              className="px-6 py-2.5 bg-amber-400 text-zinc-950 font-bold rounded-xl text-sm"
            >
              Request Custom Artist Inquiry
            </button>
          </div>
        )}
      </div>

      <Footer onOpenBookingModal={() => handleOpenBookingModal()} />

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

      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          initialArtistName={preselectedArtistName}
        />
      )}

      <FloatingConcierge onOpenBookingModal={() => handleOpenBookingModal()} />
    </main>
  );
}
