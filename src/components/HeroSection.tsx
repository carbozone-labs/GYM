"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Star, Users, Clock, MapPin } from "lucide-react";
import { GYM_INFO } from "@/data/gymData";

interface HeroSectionProps {
  onOpenTrial: () => void;
}

export default function HeroSection({ onOpenTrial }: HeroSectionProps) {
  return (
    <section className="relative min-h-[94vh] flex items-center pt-28 pb-16 overflow-hidden bg-transparent">
      {/* Darkened Gym Hero Image with Ambient Refraction */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=85"
          alt="Integrity Gym Viman Nagar Strength Floor"
          fill
          priority
          className="object-cover object-center opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/80 to-[#050507]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#050507]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Liquid Glass Social Proof Capsule */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-volt mb-7 animate-fade-up">
            <span className="text-xs sm:text-sm font-semibold text-[#C6FF00] tracking-wide">
              ⭐ 4.9 Rated Gym in Viman Nagar (508+ Reviews)
            </span>
          </div>

          {/* Bold Headline */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.98] text-white mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            Forge Your{" "}
            <span className="text-[#C6FF00] inline-block">Strongest Self</span>{" "}
            in Viman Nagar.
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-xl text-zinc-300 leading-relaxed max-w-2xl mb-9">
            Premium strength training, certified personal coaches, and a high-energy
            community right above{" "}
            <span className="text-white font-semibold">Shri Krishna Hotel</span>.
          </p>

          {/* Dual Glossy Pill CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <button
              onClick={onOpenTrial}
              className="group inline-flex items-center justify-center gap-2.5 bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-base sm:text-lg px-8 py-4 rounded-full transition-all cursor-pointer liquid-pill-btn hover:scale-[1.02] active:scale-[0.98]"
            >
              Claim 1-Day Free Pass
              <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`${GYM_INFO.whatsappUrl}?text=${encodeURIComponent(
                "Hi Integrity Gym! I'd like to know more about membership & a free trial in Viman Nagar."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 liquid-glass liquid-sheen hover:border-[#C6FF00]/50 text-white font-display font-bold uppercase tracking-wider text-base sm:text-lg px-8 py-4 rounded-full transition-all"
            >
              <MessageCircle className="w-5 h-5 text-[#C6FF00]" />
              WhatsApp Us
            </a>
          </div>

          {/* Liquid Glass Quick Stats Capsule */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 liquid-glass liquid-sheen rounded-2xl p-4 sm:p-5 max-w-2xl">
            <div className="flex items-center gap-3 sm:pr-5 sm:border-r sm:border-white/15">
              <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase text-white leading-tight">
                  500+ Active Members
                </p>
                <p className="text-xs text-zinc-300">Viman Nagar Community</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:px-5 sm:border-r sm:border-white/15">
              <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0">
                <Star className="w-5 h-5 fill-[#C6FF00]" />
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase text-white leading-tight">
                  4.9★ Google Rating
                </p>
                <p className="text-xs text-zinc-300">508+ Verified Reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:pl-5">
              <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase text-white leading-tight">
                  6 AM – 10 PM Mon–Sat
                </p>
                <p className="text-xs text-zinc-300 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C6FF00]" /> Clover Park
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
