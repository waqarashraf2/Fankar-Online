"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import ArtistRoster from "@/components/ArtistRoster";
import ArtistDetailModal from "@/components/ArtistDetailModal";
import BookingWizardModal from "@/components/BookingWizardModal";
import { Artist } from "@/data/fankarData";
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ArtistsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedArtistForDetails, setSelectedArtistForDetails] = useState<Artist | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedArtistName, setPreselectedArtistName] = useState("");

  const handleOpenBookingModal = (artistName?: string) => {
    if (artistName) setPreselectedArtistName(artistName);
    setBookingModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={handleOpenBookingModal} />

      {/* Header Banner */}
      <div className="pt-14 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/20 to-[#07080b]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mb-3">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-zinc-400">Artists</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Explore All <span className="gold-gradient-text">Artists & Celebrities</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
            Browse our complete roster of verified singers, Qawwals, stand-up comedians, live bands, and event hosts available for bookings in Pakistan and globally.
          </p>
        </div>
      </div>

      {/* Artist Roster Component */}
      <ArtistRoster
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchQuery}
        onCategorySelect={setSelectedCategory}
        onSelectArtistDetails={setSelectedArtistForDetails}
        onOpenBookingModal={handleOpenBookingModal}
      />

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
