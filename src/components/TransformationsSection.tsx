"use client";

import Image from "next/image";
import { Award, ArrowRight } from "lucide-react";
import { TRANSFORMATIONS } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

interface TransformationsSectionProps {
  onOpenTrial: () => void;
}

export default function TransformationsSection({
  onOpenTrial,
}: TransformationsSectionProps) {
  return (
    <section
      id="transformations"
      className="py-20 sm:py-24 bg-white/[0.015] border-y border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#C6FF00] mb-3">
                Member Transformations
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                Proof Over <span className="text-[#C6FF00]">Promises</span>
              </h2>
            </div>
            <button
              onClick={onOpenTrial}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-nested hover:border-[#C6FF00]/50 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#C6FF00] hover:text-white transition-all cursor-pointer"
            >
              Start Your 90-Day Transformation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRANSFORMATIONS.map((item, idx) => (
            <RevealOnScroll key={item.name} delayMs={idx * 80}>
              <div className="liquid-glass liquid-sheen rounded-2xl overflow-hidden h-full flex flex-col group hover:border-[#C6FF00]/45 transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.name} transformation at Integrity Gym`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/95 via-[#050507]/30 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#FF3B30]/90 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                    {item.duration}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C6FF00] mb-1">
                      <Award className="w-3.5 h-3.5" />
                      {item.result}
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {item.name}, {item.age}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-zinc-300 italic leading-relaxed mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-white/10 text-xs text-zinc-400 uppercase tracking-wider font-semibold">
                    Program: <span className="text-white">{item.program}</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
