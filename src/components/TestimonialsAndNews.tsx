"use client";

import React from "react";
import { 
  Star, 
  Quote, 
  Sparkles, 
  Newspaper, 
  ArrowRight,
  CheckCircle2,
  Calendar,
  Building
} from "lucide-react";
import { TESTIMONIALS } from "@/data/fankarData";

const NEWS_ARTICLES = [
  {
    title: "Sajjad Ali Makes Audience Dance at Bank of Punjab Annual Awards 2025",
    excerpt: "Famous singer Sajjad Ali delivered an electrifying live performance in Lahore, warming hearts and getting everyone to dance in an exclusive gala managed by Fankar Online.",
    date: "Corporate Highlight",
    image: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
    tag: "Live Performance",
  },
  {
    title: "Stand-Up Comedian Natalia Gul’s Brilliant Comedy Echoes with Applause",
    excerpt: "Natalia Gul entertained top corporate executives and dignitaries with sharp wit and hilarious observational humor during the prestigious awards ceremony.",
    date: "Comedy Spotlight",
    image: "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
    tag: "Comedy",
  },
  {
    title: "Best Event Hosts & Masters of Ceremony in Karachi & Lahore",
    excerpt: "A dedicated guide on how professional celebrity anchors transform weddings, product launches, and gala dinners into world-class spectacles.",
    date: "Industry Insights",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    tag: "Anchoring Guide",
  },
];

export default function TestimonialsAndNews() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#090a0f] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Testimonials Section */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
              <Quote className="w-3.5 h-3.5" />
              <span>Client Success Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Trusted by Pakistan's <br />
              <span className="gold-gradient-text">Top Brands & Families</span>
            </h2>
            <p className="text-zinc-400 mt-3 text-sm sm:text-base">
              Read how Fankar Online consistently delivers flawless celebrity bookings and technical execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-6 rounded-2xl glass-panel glass-panel-hover border border-white/5 flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed mb-6">
                    &ldquo;{testimonial.review}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.clientName}
                    className="w-11 h-11 rounded-full object-cover border border-amber-500/40"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">{testimonial.clientName}</div>
                    <div className="text-[11px] text-amber-400/90">{testimonial.organization}</div>
                    <div className="text-[10px] text-zinc-500">{testimonial.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* News & Artist Spotlight Section */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
                <Newspaper className="w-4 h-4" />
                <span>Industry News & Positive Updates</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Fankar Spotlight & <span className="gold-gradient-text">Media News</span>
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_ARTICLES.map((article, idx) => (
              <div
                key={idx}
                className="rounded-2xl glass-panel glass-panel-hover overflow-hidden border border-white/5 flex flex-col justify-between group cursor-pointer"
              >
                <div className="relative h-48 w-full bg-zinc-950 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png";
                    }}
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-amber-400 border border-amber-500/30">
                    {article.tag}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] text-zinc-500 mb-1.5">{article.date}</div>
                    <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 mb-2">
                      {article.title}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-amber-400 font-semibold">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
