"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { NEWS_POSTS } from "@/data/fankarData";
import { Newspaper, Calendar, User, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function NewsPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Header */}
      <div className="pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/30 to-[#07080b]">
        <div className="max-w-7xl mx-auto text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Music Industry & Event News</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Latest News & <span className="gold-gradient-text">Artist Updates</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed">
            Stay updated with positive music news, celebrity concert highlights, festival reviews, and entertainment industry insights in Pakistan.
          </p>
        </div>
      </div>

      {/* News Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_POSTS.map((post) => (
            <Link
              key={post.id}
              href={`/news/${post.slug}`}
              className="rounded-3xl glass-panel glass-panel-hover overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
            >
              <div className="relative h-56 w-full bg-zinc-950 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
                  }}
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[11px] font-bold text-amber-400 border border-amber-500/30">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-zinc-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-amber-400" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-amber-400 font-bold">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer onOpenBookingModal={() => setBookingModalOpen(true)} />

      {bookingModalOpen && (
        <BookingWizardModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
        />
      )}

      <FloatingConcierge onOpenBookingModal={() => setBookingModalOpen(true)} />
    </main>
  );
}
