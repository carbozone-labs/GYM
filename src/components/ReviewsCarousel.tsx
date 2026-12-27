"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { GOOGLE_REVIEWS, GYM_INFO } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? GOOGLE_REVIEWS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === GOOGLE_REVIEWS.length - 1 ? 0 : i + 1));

  const visibleReviews = [
    GOOGLE_REVIEWS[activeIndex],
    GOOGLE_REVIEWS[(activeIndex + 1) % GOOGLE_REVIEWS.length],
    GOOGLE_REVIEWS[(activeIndex + 2) % GOOGLE_REVIEWS.length],
  ];

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass-nested mb-4">
                <span className="flex items-center gap-0.5 text-[#C6FF00]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C6FF00]" />
                  ))}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  {GYM_INFO.rating} / 5.0 ({GYM_INFO.reviewCount} Google Reviews)
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                Trusted By <span className="text-[#C6FF00]">Viman Nagar</span>
              </h2>
            </div>

            {/* Frosted Glass Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full liquid-glass hover:border-[#C6FF00]/60 text-white hover:text-[#C6FF00] flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next review"
                className="w-11 h-11 rounded-full liquid-glass hover:border-[#C6FF00]/60 text-white hover:text-[#C6FF00] flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 liquid-sheen ${
                idx === 0 ? "liquid-glass-volt" : "liquid-glass"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full liquid-glass-nested text-[#C6FF00] font-display font-bold text-lg flex items-center justify-center shrink-0">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-zinc-400">{review.badge}</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full liquid-glass-nested text-zinc-200">
                    Google
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#C6FF00]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C6FF00]" />
                    ))}
                  </div>
                  <span className="text-xs text-zinc-400">{review.timeAgo}</span>
                </div>

                <div className="relative">
                  <Quote className="w-5 h-5 text-white/15 absolute -top-1 -left-1" />
                  <p className="text-sm text-zinc-200 leading-relaxed pl-2">
                    {review.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {GOOGLE_REVIEWS.map((r, i) => (
            <button
              key={r.id}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === activeIndex
                  ? "w-8 bg-[#C6FF00] shadow-[0_0_12px_rgba(198,255,0,0.6)]"
                  : "w-2 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
