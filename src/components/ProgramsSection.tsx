"use client";

import Image from "next/image";
import {
  Dumbbell,
  Flame,
  UserCheck,
  TrendingDown,
  HeartPulse,
  Apple,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { PROGRAMS, ProgramItem } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

interface ProgramsSectionProps {
  onOpenTrial: (defaultGoal?: string) => void;
}

const ICON_MAP: Record<ProgramItem["iconName"], typeof Dumbbell> = {
  dumbbell: Dumbbell,
  flame: Flame,
  userCheck: UserCheck,
  trendingDown: TrendingDown,
  heartPulse: HeartPulse,
  apple: Apple,
};

export default function ProgramsSection({ onOpenTrial }: ProgramsSectionProps) {
  return (
    <section id="programs" className="py-20 sm:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#C6FF00] mb-3">
                Training Programs &amp; Facilities
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                Built For <span className="text-[#C6FF00]">Real Results</span>
              </h2>
            </div>
            <p className="text-zinc-300 max-w-md text-sm sm:text-base">
              Six specialized training zones under one roof in Sainik Nagar, equipped
              for beginners, athletes, and busy Viman Nagar professionals.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((program, idx) => {
            const Icon = ICON_MAP[program.iconName];
            return (
              <RevealOnScroll key={program.id} delayMs={idx * 70}>
                <div className="group liquid-glass liquid-sheen rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C6FF00]/50 hover:shadow-[0_12px_40px_rgba(198,255,0,0.16)]">
                  {/* Card Image */}
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-[#050507]/30 to-transparent" />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full liquid-glass-nested text-[11px] font-bold uppercase tracking-widest text-[#C6FF00]">
                      {program.category}
                    </div>
                    <div className="absolute bottom-3 right-4 w-10 h-10 rounded-xl bg-[#C6FF00] text-black flex items-center justify-center liquid-pill-btn">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2 group-hover:text-[#C6FF00] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                      {program.description}
                    </p>

                    <ul className="space-y-2 mb-6 mt-auto">
                      {program.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200"
                        >
                          <Check className="w-4 h-4 text-[#C6FF00] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => onOpenTrial(program.title)}
                      className="w-full py-2.5 px-4 rounded-full liquid-glass-nested hover:bg-[#C6FF00] text-white hover:text-black hover:border-[#C6FF00] font-display font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      Try This Program Free
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
