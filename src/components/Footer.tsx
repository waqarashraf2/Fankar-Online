"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  Check, 
  Globe, 
  Music, 
  ShieldCheck,
  Sparkles 
} from "lucide-react";
import { SITE_INFO, CATEGORIES } from "@/data/fankarData";

interface FooterProps {
  onCategorySelect?: (slug: string) => void;
  onOpenBookingModal: () => void;
}

export default function Footer({ onCategorySelect, onOpenBookingModal }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-[#050608] border-t border-amber-500/20 text-zinc-400 text-xs relative overflow-hidden">
      {/* Top Gold Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1: About & Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center group">
              <img
                src={SITE_INFO.logoAlt}
                alt="Fankar Online Logo"
                className="max-h-12 w-auto object-contain [filter:invert(1)_hue-rotate(180deg)_brightness(1.2)] drop-shadow-[0_2px_12px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = SITE_INFO.logo;
                }}
              />
            </Link>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              Fankar Online is Pakistan&apos;s premier online artist management and booking facilitation portal, providing seamless celebrity bookings, concert stage production, and technical riders for corporate galas, weddings, and public mega festivals.
            </p>

            <div className="pt-2 space-y-2">
              <a href={`tel:${SITE_INFO.phone}`} className="flex items-center gap-2 text-zinc-300 hover:text-amber-400 transition-colors">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{SITE_INFO.phone} (24/7 Booking Hotline)</span>
              </a>
              <a href={`mailto:${SITE_INFO.email}`} className="flex items-center gap-2 text-zinc-300 hover:text-amber-400 transition-colors">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
              <div className="flex items-center gap-2 text-zinc-400">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{SITE_INFO.address}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Top Artist Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Popular Categories
            </h4>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/artist-category/${cat.slug}`}
                    className="text-zinc-400 hover:text-amber-400 transition-colors block text-left"
                  >
                    {cat.name} ({cat.count}+)
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation Pages */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/artists" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  All Artists Catalog
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  How We Work & Booking Process
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  Sound, Stage & Lighting Services
                </Link>
              </li>
              <li>
                <Link href="/past-events" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  Past Events Highlights
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  Music News & Updates
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  About Fankar Online
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-zinc-400 hover:text-amber-400 transition-colors block">
                  Contact Talent Desk
                </Link>
              </li>
              <li>
                <Link href="/register-as-artist" className="text-amber-400 hover:underline block font-semibold">
                  ★ Register As An Artist
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Quick Booking */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Artist Alert & News
            </h4>
            <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
              Get notified when top artists announce new tour dates or discounted seasonal availability.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="w-full px-3 py-2.5 bg-black/60 rounded-xl text-xs text-white border border-white/10 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-t border-white/5">
              <button
                onClick={onOpenBookingModal}
                className="w-full py-2 rounded-xl bg-white/5 hover:bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold transition-all cursor-pointer"
              >
                Book An Artist Now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <div>
            © {new Date().getFullYear()} <strong>Fankar Online</strong>. All Rights Reserved. Pakistan&apos;s Premier Artist Booking Portal.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-amber-400">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms-for-singers" className="hover:text-amber-400">Terms for Singers</Link>
            <span>•</span>
            <span>Karachi</span>
            <span>•</span>
            <span>Lahore</span>
            <span>•</span>
            <span>Islamabad</span>
            <span>•</span>
            <span>Dubai</span>
            <span>•</span>
            <span>London</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
