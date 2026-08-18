"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesGrid from "@/components/CategoriesGrid";
import ArtistRoster from "@/components/ArtistRoster";
import ArtistDetailModal from "@/components/ArtistDetailModal";
import BookingWizardModal from "@/components/BookingWizardModal";
import HowItWorks from "@/components/HowItWorks";
import EventServices from "@/components/EventServices";
import PastEventsGallery from "@/components/PastEventsGallery";
import TestimonialsAndNews from "@/components/TestimonialsAndNews";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import { Artist } from "@/data/fankarData";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedArtistForDetails, setSelectedArtistForDetails] = useState<Artist | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedArtistName, setPreselectedArtistName] = useState("");

  const handleOpenBookingModal = (artistName?: string) => {
    if (artistName) {
      setPreselectedArtistName(artistName);
    }
    setBookingModalOpen(true);
  };

  const handleSearchFocus = () => {
    const artistSection = document.getElementById("artists");
    if (artistSection) {
      artistSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      {/* Navigation Header */}
      <Navbar
        onOpenBookingModal={handleOpenBookingModal}
        onSearchFocus={handleSearchFocus}
      />

      {/* Hero Section with Live Artist Slider & Search */}
      <HeroSection
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* Categories Grid (24 categories) */}
      <CategoriesGrid
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Filterable Artist Roster */}
      <ArtistRoster
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchQuery}
        onCategorySelect={setSelectedCategory}
        onSelectArtistDetails={setSelectedArtistForDetails}
        onOpenBookingModal={handleOpenBookingModal}
      />

      {/* 4-Step How It Works */}
      <HowItWorks onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Production, Sound & Event Services */}
      <EventServices onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Past Events & Grand Galas Gallery */}
      <PastEventsGallery onOpenBookingModal={handleOpenBookingModal} />

      {/* Client Testimonials & Industry News */}
      <TestimonialsAndNews />

      {/* FAQ Section */}
      <FaqSection onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Footer */}
      <Footer
        onCategorySelect={setSelectedCategory}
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
