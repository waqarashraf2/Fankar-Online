"use client";

import React from "react";
import { 
  Music, 
  Mic2, 
  Sparkles, 
  Radio, 
  Flame, 
  Smile, 
  Presentation, 
  Compass, 
  Moon, 
  Zap, 
  Volume2, 
  Globe,
  ArrowUpRight,
  Layers
} from "lucide-react";
import { CATEGORIES, Category } from "@/data/fankarData";

interface CategoriesGridProps {
  selectedCategory: string;
  onSelectCategory: (categorySlug: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Mic2: <Mic2 className="w-6 h-6 text-amber-400" />,
  Music: <Music className="w-6 h-6 text-amber-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
  Radio: <Radio className="w-6 h-6 text-amber-400" />,
  Flame: <Flame className="w-6 h-6 text-amber-400" />,
  Smile: <Smile className="w-6 h-6 text-amber-400" />,
  Presentation: <Presentation className="w-6 h-6 text-amber-400" />,
  Compass: <Compass className="w-6 h-6 text-amber-400" />,
  Moon: <Moon className="w-6 h-6 text-amber-400" />,
  Zap: <Zap className="w-6 h-6 text-amber-400" />,
  Volume2: <Volume2 className="w-6 h-6 text-amber-400" />,
  Globe: <Globe className="w-6 h-6 text-amber-400" />,
};

export default function CategoriesGrid({
  selectedCategory,
  onSelectCategory,
}: CategoriesGridProps) {
  const handleCategoryClick = (slug: string) => {
    onSelectCategory(slug === selectedCategory ? "all" : slug);
    const artistsSection = document.getElementById("artists");
    if (artistsSection) {
      artistsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="all-categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#07080b] relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-bold mb-3">
              <Layers className="w-4 h-4" />
              <span>Explore by Category</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Top Talent <span className="gold-gradient-text">Categories</span>
            </h2>
            <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">
              Explore Pakistan's most comprehensive artist roster covering every genre from traditional Qawwali and mystical Sufi to stadium rock and viral youth sensations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectCategory("all")}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-amber-400 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20"
                  : "bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:border-amber-500/30"
              }`}
            >
              View All (24 Genres)
            </button>
          </div>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.slug;
            return (
              <div
                key={category.id}
                id={`category-${category.slug}`}
                onClick={() => handleCategoryClick(category.slug)}
                className={`group relative p-6 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden ${
                  isSelected
                    ? "bg-amber-950/40 border-2 border-amber-400 shadow-xl shadow-amber-500/15"
                    : "glass-panel glass-panel-hover border border-white/5"
                }`}
              >
                {/* Top icon and count */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                    {iconMap[category.icon] || <Music className="w-6 h-6 text-amber-400" />}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-amber-300/80 border border-white/5">
                    {category.count}+ Artists
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                  <span>{category.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-amber-400" />
                </h3>
                <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {category.description}
                </p>

                {/* Bottom Active Indicator */}
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className={`font-medium ${isSelected ? "text-amber-400" : "text-zinc-500 group-hover:text-zinc-300"}`}>
                    {isSelected ? "Filter Applied ✓" : "Browse Artists"}
                  </span>
                  <span className="text-amber-400/80 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>

                {/* Hover ambient accent */}
                <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
