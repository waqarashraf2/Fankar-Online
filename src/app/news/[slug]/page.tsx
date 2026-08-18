"use client";

import React, { useState, use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingConcierge from "@/components/FloatingConcierge";
import BookingWizardModal from "@/components/BookingWizardModal";
import { NEWS_POSTS } from "@/data/fankarData";
import { Calendar, User, ArrowLeft, Share2, Sparkles, Phone } from "lucide-react";
import Link from "next/link";

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default function NewsArticlePage({ params }: NewsArticlePageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const post = NEWS_POSTS.find((p) => p.slug === slug || p.id === slug) || NEWS_POSTS[0];
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100 relative">
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Breadcrumb Header */}
      <div className="pt-10 pb-6 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-gradient-to-b from-amber-950/20 to-[#07080b]">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/news" className="hover:underline">News</Link>
            <span>/</span>
            <span className="text-zinc-400 truncate max-w-xs">{post.title}</span>
          </div>

          <Link href="/news" className="text-xs text-zinc-400 hover:text-amber-400 flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All News</span>
          </Link>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold border border-amber-500/20">
            {post.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight leading-snug">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-xs text-zinc-400 mt-4 pb-6 border-b border-white/10">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-400" />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-amber-400" />
              By {post.author}
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative h-[320px] sm:h-[450px] w-full rounded-3xl overflow-hidden glass-panel border border-amber-500/30 mb-10 bg-zinc-950">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
            }}
          />
        </div>

        {/* Text Body */}
        <div className="prose prose-invert max-w-none text-zinc-300 space-y-6 text-sm sm:text-base leading-relaxed">
          <p className="text-lg text-amber-200/90 font-medium">
            {post.excerpt}
          </p>
          <p>
            {post.content}
          </p>
          <p>
            Fankar Online remains Pakistan&apos;s leading online artist booking and event management platform, bridging the gap between world-class musical performers and grand event organizers across Karachi, Lahore, Islamabad, and global tours.
          </p>
        </div>

        {/* Bottom Booking CTA Card */}
        <div className="mt-12 p-8 rounded-3xl glass-panel border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-black to-amber-950/40 text-center space-y-4">
          <h3 className="text-xl font-bold text-white">Looking to Book Top Artists for Your Next Event?</h3>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto">
            Contact our dedicated talent desk for instant artist availability, transparent rates, and sound production.
          </p>
          <button
            onClick={() => setBookingModalOpen(true)}
            className="px-8 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 text-sm cursor-pointer"
          >
            Start Booking Inquiry
          </button>
        </div>
      </article>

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
