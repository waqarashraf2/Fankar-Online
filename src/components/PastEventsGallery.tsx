"use client";

import React, { useState } from "react";
import { 
  Trophy, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Play, 
  ArrowRight,
  ShieldCheck,
  CheckCircle
} from "lucide-react";
import { EVENT_HIGHLIGHTS, EventHighlight } from "@/data/fankarData";

interface PastEventsGalleryProps {
  onOpenBookingModal: (artistName?: string) => void;
}

export default function PastEventsGallery({ onOpenBookingModal }: PastEventsGalleryProps) {
  const [activeHighlight, setActiveHighlight] = useState<EventHighlight>(EVENT_HIGHLIGHTS[0]);

  return (
    <section id="past-events" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#07080b] relative border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-amber-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-3">
              <Trophy className="w-4 h-4" />
              <span>Proven Track Record</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Past Events & <span className="gold-gradient-text">Highlights</span>
            </h2>
            <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">
              A glimpse into grand corporate galas, government celebrations, and stadium concerts curated and executed with excellence by Fankar Online.
            </p>
          </div>
        </div>

        {/* Featured Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          {/* Main Active Event Preview */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden glass-panel border border-amber-500/30 relative group shadow-2xl">
            <div className="relative h-[320px] sm:h-[420px] w-full bg-zinc-950">
              <img
                src={activeHighlight.image}
                alt={activeHighlight.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/40 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-amber-500/90 text-zinc-950 text-xs font-bold shadow-lg">
                  {activeHighlight.tag}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-4 text-xs text-amber-300 mb-2 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeHighlight.venue}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeHighlight.date}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {activeHighlight.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-2">
                  {activeHighlight.description}
                </p>
              </div>
            </div>
          </div>

          {/* Event Selectors List */}
          <div className="lg:col-span-5 space-y-4">
            {EVENT_HIGHLIGHTS.map((event) => {
              const isCurrent = activeHighlight.id === event.id;
              return (
                <div
                  key={event.id}
                  onClick={() => setActiveHighlight(event)}
                  className={`p-5 rounded-2xl transition-all cursor-pointer border ${
                    isCurrent
                      ? "bg-amber-950/40 border-amber-400 shadow-xl shadow-amber-500/10"
                      : "glass-panel glass-panel-hover border-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                      {event.tag}
                    </span>
                    <span className="text-[11px] text-zinc-400">{event.date}</span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-white mb-1.5">
                    {event.title}
                  </h4>

                  <p className="text-xs text-zinc-400 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-zinc-300 font-medium">
                      Artist: <strong className="text-amber-300">{event.artist}</strong>
                    </span>
                    <span className={`text-xs font-bold ${isCurrent ? "text-amber-400" : "text-zinc-500"}`}>
                      {isCurrent ? "Currently Viewing" : "View Details →"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
