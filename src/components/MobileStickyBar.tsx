"use client";

import { MessageCircle, Zap } from "lucide-react";
import { GYM_INFO } from "@/data/gymData";

interface MobileStickyBarProps {
  onOpenTrial: () => void;
}

export default function MobileStickyBar({ onOpenTrial }: MobileStickyBarProps) {
  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 liquid-glass rounded-full p-1.5 flex items-center gap-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
      <button
        onClick={onOpenTrial}
        className="flex-1 bg-[#C6FF00] text-black font-display font-bold uppercase tracking-wider text-xs sm:text-sm py-3 rounded-full flex items-center justify-center gap-1.5 liquid-pill-btn cursor-pointer"
      >
        <Zap className="w-4 h-4 fill-black" />
        Book Free Trial
      </button>

      <a
        href={`${GYM_INFO.whatsappUrl}?text=${encodeURIComponent(
          "Hi Integrity Gym! I'd like to book a free trial in Viman Nagar."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 liquid-glass-nested hover:border-[#C6FF00]/50 text-white font-display font-bold uppercase tracking-wider text-xs sm:text-sm py-3 rounded-full flex items-center justify-center gap-1.5"
      >
        <MessageCircle className="w-4 h-4 text-[#C6FF00]" />
        WhatsApp Now
      </a>
    </div>
  );
}
