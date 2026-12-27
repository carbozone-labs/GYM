"use client";

import { useState, useEffect, FormEvent } from "react";
import { X, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { GYM_INFO } from "@/data/gymData";

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultGoal?: string;
}

const GOALS = [
  "Weight Loss Transformation",
  "Strength & Hypertrophy",
  "Personal Training (1-on-1)",
  "Functional & HIIT",
  "General Fitness & Energy",
];

export default function FreeTrialModal({
  isOpen,
  onClose,
  defaultGoal,
}: FreeTrialModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [timeSlot, setTimeSlot] = useState("Morning 6–10 AM");
  const [goal, setGoal] = useState(defaultGoal || GOALS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultGoal) {
      setGoal(defaultGoal);
    }
  }, [defaultGoal]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hi Integrity Gym! I'd like to claim my 1-Day Free Trial Pass:\n• Name: ${name}\n• Phone: ${phone}\n• Preferred Slot: ${timeSlot}\n• Goal: ${goal}\n\nSee you at 2nd Floor, above Shri Krishna Hotel!`
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div className="relative w-full max-w-md liquid-glass-volt rounded-3xl p-6 sm:p-8 shadow-2xl animate-fade-up">
        <button
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full liquid-glass-nested text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-4 space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#C6FF00]/20 border border-[#C6FF00] text-[#C6FF00] flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(198,255,0,0.3)]">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h3
                id="trial-modal-title"
                className="font-display text-3xl font-bold uppercase text-white mb-2"
              >
                Free Pass Reserved!
              </h3>
              <p className="text-sm text-zinc-200 leading-relaxed">
                Welcome to Integrity Gym,{" "}
                <span className="text-white font-semibold">{name}</span>! Your{" "}
                <span className="text-[#C6FF00] font-semibold">1-Day Free Pass</span>{" "}
                for <span className="text-white font-semibold">{timeSlot}</span> is
                ready.
              </p>
            </div>

            <div className="liquid-glass-nested rounded-2xl p-4 text-left text-xs text-zinc-300 space-y-1">
              <p>
                <strong className="text-white">Goal:</strong> {goal}
              </p>
              <p>
                <strong className="text-white">Location:</strong> 2nd Floor, above
                Shri Krishna Hotel, Viman Nagar
              </p>
            </div>

            <a
              href={`${GYM_INFO.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-full bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 liquid-pill-btn"
            >
              <MessageCircle className="w-5 h-5" />
              Send Details via WhatsApp
            </a>

            <button
              type="button"
              onClick={resetAndClose}
              className="text-xs text-zinc-300 hover:text-white underline cursor-pointer"
            >
              Return to website
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#C6FF00] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Limited Viman Nagar Offer
            </div>
            <h3
              id="trial-modal-title"
              className="font-display text-3xl font-bold uppercase text-white mb-1"
            >
              Claim 1-Day Free Pass
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mb-6">
              Experience our equipment, certified coaches, and community with zero
              obligation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {["Morning 6–10 AM", "Evening 5–10 PM"].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        timeSlot === slot
                          ? "bg-[#C6FF00] text-black liquid-pill-btn"
                          : "liquid-glass-nested text-zinc-200 hover:border-white/35"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                  Primary Fitness Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white outline-none [&>option]:bg-[#0e0e14] [&>option]:text-white"
                >
                  {GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 mt-2 rounded-full bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-base transition-all cursor-pointer liquid-pill-btn"
              >
                Unlock My 1-Day Free Pass
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
