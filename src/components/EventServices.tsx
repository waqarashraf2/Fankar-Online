"use client";

import React from "react";
import { 
  Volume2, 
  Tv, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Headphones,
  Sliders,
  Camera
} from "lucide-react";

interface EventServicesProps {
  onOpenBookingModal: () => void;
}

const SERVICES = [
  {
    icon: <Volume2 className="w-6 h-6 text-amber-400" />,
    title: "Concert Sound & Line Arrays",
    desc: "Premium concert sound systems (JBL, L-Acoustics, d&b) with certified digital mixers and live sound engineers tailored to artist technical riders.",
    features: ["Digital FOH & Monitor Mixing", "Wireless Shure/Sennheiser Mics", "In-Ear Monitor Systems (IEM)"]
  },
  {
    icon: <Sparkles className="w-6 h-6 text-amber-400" />,
    title: "Stage Lighting & Visual FX",
    desc: "Intelligent DMX moving heads, beam fixtures, haze/fog machines, cold sparklers, and synchronized lighting shows for mesmerizing visual impact.",
    features: ["Sharpy & Spot Moving Heads", "CO2 Jets & Cold Pyro", "Custom Stage Lighting Design"]
  },
  {
    icon: <Tv className="w-6 h-6 text-amber-400" />,
    title: "High-Definition LED Video Walls",
    desc: "P2.6 & P3.9 indoor and outdoor ultra-bright curved LED video screens with multi-camera live video switching and custom backdrop visual graphics.",
    features: ["4K Multi-Camera Live Switching", "Custom Stage Visual Backdrops", "Seamless Truss Rigging"]
  },
  {
    icon: <Users className="w-6 h-6 text-amber-400" />,
    title: "Celebrity Hospitality & Security",
    desc: "End-to-end VIP security protocol, luxury artist transit, dedicated green room hospitality, and 100% on-time stage management.",
    features: ["VIP Escort & Bouncer Protocol", "Luxury Fleet Transit", "Green Room Rider Fulfillment"]
  },
  {
    icon: <Camera className="w-6 h-6 text-amber-400" />,
    title: "Multi-Cam PR & Media Coverage",
    desc: "Full event videography, cinematic drone coverage, press releases, and social media spotlight across Pakistan's entertainment channels.",
    features: ["4K Cinematic Highlights", "Press Release Dissemination", "Live Streaming to Social Channels"]
  },
  {
    icon: <Sliders className="w-6 h-6 text-amber-400" />,
    title: "Complete Turnkey Event Production",
    desc: "We take full care of your event from stage fabrication and acoustic calibration to legal NOC coordination and show calling.",
    features: ["Turnkey Project Management", "Acoustic Venue Assessment", "Dedicated Show Director"]
  }
];

export default function EventServices({ onOpenBookingModal }: EventServicesProps) {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090a0f] relative border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-amber-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sliders className="w-3.5 h-3.5" />
            <span>We Take Full Care of Your Event</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Sound, Stage & <span className="gold-gradient-text">Event Production</span>
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            Beyond artist booking, Fankar Online delivers world-class concert sound, stage engineering, and technical rider execution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl glass-panel glass-panel-hover border border-white/5 hover:border-amber-500/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                  {service.icon}
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              {/* Bullet Features */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                {service.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
