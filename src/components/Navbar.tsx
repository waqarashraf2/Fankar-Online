"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  CalendarCheck,
  ChevronDown,
  Music
} from "lucide-react";
import { SITE_INFO, CATEGORIES } from "@/data/fankarData";

interface NavbarProps {
  onOpenBookingModal: (artistName?: string) => void;
  onSearchFocus?: () => void;
}

export default function Navbar({ onOpenBookingModal, onSearchFocus }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Notification & Contact Bar */}
      <div className="w-full bg-gradient-to-r from-amber-950/80 via-black to-amber-950/80 border-b border-amber-500/20 text-xs py-2 px-4 text-zinc-300 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              The First Online Artist Booking Portal of Pakistan
            </span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-400">Karachi • Lahore • Islamabad • Global Tours</span>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href={`tel:${SITE_INFO.phone}`} 
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a 
              href={`mailto:${SITE_INFO.email}`} 
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{SITE_INFO.email}</span>
            </a>
            <button 
              onClick={() => onOpenBookingModal()}
              className="text-amber-300 hover:text-amber-200 underline font-medium text-xs ml-2 cursor-pointer"
            >
              Book Your Artist Now
            </button>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#07080b]/95 backdrop-blur-xl border-b border-amber-500/20 shadow-2xl py-3" 
            : "bg-[#07080b]/85 backdrop-blur-md border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Official Fankar Online Logo with Golden Wings & Bright Text */}
          <Link href="/" className="flex items-center group">
            <div className="relative h-10 sm:h-12 w-auto flex items-center">
              <img
                src={SITE_INFO.logoAlt}
                alt="Fankar Online Logo"
                className="h-9 sm:h-11 w-auto object-contain [filter:invert(1)_hue-rotate(180deg)_brightness(1.2)] drop-shadow-[0_2px_12px_rgba(212,175,55,0.35)] group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = SITE_INFO.logo;
                }}
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link 
              href="/artists" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              Browse Artists
            </Link>

            {/* Categories Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setCategoriesDropdownOpen(true)}
              onMouseLeave={() => setCategoriesDropdownOpen(false)}
            >
              <button 
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
              >
                <span>Categories</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {categoriesDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-80 p-2 rounded-2xl glass-panel border border-amber-500/30 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 px-3 py-2 border-b border-white/5">
                    Artist Categories (24+)
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1 space-y-0.5">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/artist-category/${cat.slug}`}
                        onClick={() => setCategoriesDropdownOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Music className="w-3.5 h-3.5 text-amber-400" />
                          {cat.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-zinc-400">
                          {cat.count}+
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link 
              href="/how-we-work" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              How We Work
            </Link>

            <Link 
              href="/services" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              Sound & Stage
            </Link>

            <Link 
              href="/past-events" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              Past Events
            </Link>

            <Link 
              href="/news" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              News & Updates
            </Link>

            <Link 
              href="/about-us" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              About
            </Link>

            <Link 
              href="/contact-us" 
              className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-amber-400 rounded-lg hover:bg-white/5 transition-all"
            >
              Contact
            </Link>
          </nav>

          {/* Quick Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {onSearchFocus && (
              <button
                onClick={onSearchFocus}
                aria-label="Search artists"
                className="p-2.5 rounded-xl bg-white/5 hover:bg-amber-500/10 text-zinc-300 hover:text-amber-400 border border-white/10 hover:border-amber-500/30 transition-all cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => onOpenBookingModal()}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-zinc-950 rounded-xl overflow-hidden shadow-lg shadow-amber-500/20 group cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 group-hover:from-amber-300 group-hover:to-amber-400 transition-all"></span>
              <span className="relative flex items-center gap-2">
                <CalendarCheck className="w-4 h-4" />
                Book An Artist
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            {onSearchFocus && (
              <button
                onClick={onSearchFocus}
                className="p-2 rounded-lg bg-white/5 text-zinc-300 border border-white/10"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col p-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center"
            >
              <img
                src={SITE_INFO.logoAlt}
                alt="Fankar Online Logo"
                className="h-9 w-auto object-contain [filter:invert(1)_hue-rotate(180deg)_brightness(1.2)] drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = SITE_INFO.logo;
                }}
              />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 space-y-3">
            <Link
              href="/artists"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              Browse All Artists
            </Link>
            <Link
              href="/how-we-work"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              How We Work
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              Sound, Stage & Lighting
            </Link>
            <Link
              href="/past-events"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              Past Mega Events
            </Link>
            <Link
              href="/news"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              News & Updates
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              About Fankar Online
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-amber-400"
            >
              Contact Us
            </Link>
            <Link
              href="/register-as-artist"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-amber-400"
            >
              ★ Register as Artist
            </Link>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 text-center"
            >
              Book An Artist Now
            </button>
            <a
              href={`https://wa.me/${SITE_INFO.whatsapp}?text=Hello%20Fankar%20Online,%20I%20want%20to%20inquire%20about%20booking%20an%20artist`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 text-center text-xs font-semibold text-amber-400 bg-white/5 border border-amber-500/30 rounded-xl"
            >
              Chat on WhatsApp: {SITE_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
