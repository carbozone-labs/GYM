"use client";

import { useState, FormEvent } from "react";
import {
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  MessageCircle,
  Navigation,
  Shield,
  Dumbbell,
} from "lucide-react";
import { GYM_INFO } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

export default function LocationFooter() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitTime, setVisitTime] = useState("Morning (6 AM – 10 AM)");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const tourWhatsapp = encodeURIComponent(
    `Hi Integrity Gym! I just booked a Free Tour:\n• Name: ${name}\n• Phone: ${phone}\n• Preferred Time: ${visitTime}\nLooking forward to visiting above Shri Krishna Hotel!`
  );

  return (
    <footer
      id="contact"
      className="bg-white/[0.015] border-t border-white/10 pt-20 pb-28 md:pb-12 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#C6FF00] mb-3">
              Visit Integrity Gym
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white">
              Train In <span className="text-[#C6FF00]">Viman Nagar</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left Side: Exact Info + Book a Free Tour Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="liquid-glass rounded-3xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Exact Location
                  </h3>
                  <p className="text-white text-sm sm:text-base font-medium leading-relaxed">
                    {GYM_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Gym Timings
                  </h3>
                  <p className="text-white text-sm sm:text-base font-medium">
                    Monday – Saturday: 6:00 AM – 10:00 PM
                  </p>
                  <p className="text-[#FF3B30] text-xs font-bold uppercase tracking-wider mt-0.5">
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl liquid-glass-nested flex items-center justify-center text-[#C6FF00] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Phone / WhatsApp
                  </h3>
                  <a
                    href="tel:+918007170068"
                    className="text-white hover:text-[#C6FF00] text-base font-bold tracking-wide transition-colors"
                  >
                    {GYM_INFO.phoneAlt} ({GYM_INFO.phoneDisplay})
                  </a>
                </div>
              </div>
            </div>

            {/* Liquid Glass Tour Form */}
            <div className="liquid-glass rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-1">
                Book a Free Tour
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 mb-5">
                Walk in, meet our certified coaches, and inspect the floor before
                you commit.
              </p>

              {submitted ? (
                <div className="liquid-glass-volt rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C6FF00] shrink-0" />
                    <div>
                      <p className="font-display text-lg font-bold uppercase text-white">
                        Tour Request Confirmed!
                      </p>
                      <p className="text-xs text-zinc-200">
                        We&apos;ve reserved your slot for{" "}
                        <span className="text-[#C6FF00] font-semibold">
                          {visitTime}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`${GYM_INFO.whatsappUrl}?text=${tourWhatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C6FF00] text-black font-display font-bold uppercase tracking-wider text-xs px-5 py-2.5 rounded-full liquid-pill-btn"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                      }}
                      className="text-xs text-zinc-300 hover:text-white underline cursor-pointer"
                    >
                      Book another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-400 outline-none"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <select
                      value={visitTime}
                      onChange={(e) => setVisitTime(e.target.value)}
                      aria-label="Preferred Tour Time"
                      className="flex-1 liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-sm text-white outline-none [&>option]:bg-[#0e0e14] [&>option]:text-white"
                    >
                      <option value="Morning (6 AM – 10 AM)">
                        Morning (6 AM – 10 AM)
                      </option>
                      <option value="Midday (10 AM – 5 PM)">
                        Midday (10 AM – 5 PM)
                      </option>
                      <option value="Evening (5 PM – 10 PM)">
                        Evening (5 PM – 10 PM)
                      </option>
                    </select>
                    <button
                      type="submit"
                      className="bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-sm px-6 py-3 rounded-full transition-all cursor-pointer liquid-pill-btn shrink-0"
                    >
                      Book Free Tour
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Side: Liquid Glass Embedded Map Frame */}
          <div className="lg:col-span-6">
            <div className="liquid-glass rounded-3xl overflow-hidden h-full min-h-[420px] flex flex-col">
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C6FF00] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Sainik Nagar • Clover Park • Viman Nagar
                  </span>
                </div>
                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C6FF00] hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Open in Maps
                </a>
              </div>

              <div className="relative flex-1 bg-[#050507]">
                <iframe
                  title="Integrity Gym Viman Nagar Pune Map"
                  src="https://www.google.com/maps?q=Integrity+Gym+Sainik+Nagar+Clover+Park+Viman+Nagar+Pune+411014&output=embed"
                  className="w-full h-full min-h-[340px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-85"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs liquid-glass rounded-2xl p-4 shadow-2xl">
                  <p className="font-display text-sm font-bold uppercase text-[#C6FF00] mb-1">
                    Landmark: Above Shri Krishna Hotel
                  </p>
                  <p className="text-xs text-zinc-200 leading-snug">
                    2nd Floor, Sainik Nagar, Clover Park, Viman Nagar, Pune 411014
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-6 h-6 bg-[#C6FF00] text-black rounded-full">
              <Shield className="w-4 h-4 stroke-[2.2]" />
              <Dumbbell className="w-2.5 h-2.5 absolute stroke-[2.5]" />
            </div>
            <span className="font-display uppercase tracking-wider text-white font-bold">
              INTEGRITY GYM
            </span>
            <span>• Viman Nagar, Pune</span>
            <span className="px-3 py-1 rounded-full liquid-glass-nested text-[10px] font-bold uppercase tracking-wider text-[#C6FF00]">
              Concept Demo — Built for Integrity Gym
            </span>
          </div>
          <p>© 2026 Integrity Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
