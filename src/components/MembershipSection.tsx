"use client";

import { useState } from "react";
import { Check, Sparkles, ArrowUpRight } from "lucide-react";
import { MEMBERSHIP_PLANS, BillingCycle } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

interface MembershipSectionProps {
  onOpenTrial: (defaultGoal?: string) => void;
}

const CYCLE_LABELS: { id: BillingCycle; label: string; badge?: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "quarterly", label: "Quarterly", badge: "Save 13%" },
  { id: "annual", label: "Annual", badge: "Save 33%" },
];

export default function MembershipSection({
  onOpenTrial,
}: MembershipSectionProps) {
  const [cycle, setCycle] = useState<BillingCycle>("quarterly");

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 bg-white/[0.015] border-y border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#C6FF00] mb-3">
              Membership Plans
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mb-4">
              Invest In Your <span className="text-[#C6FF00]">Strength</span>
            </h2>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-300 liquid-glass-nested inline-block px-4 py-1.5 rounded-full mb-6">
              Sample Pricing – Contact for Current Offers
            </p>

            {/* Liquid Glass Billing Toggle */}
            <div className="flex justify-center">
              <div className="inline-flex items-center p-1.5 liquid-glass rounded-full">
                {CYCLE_LABELS.map((item) => {
                  const active = cycle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCycle(item.id)}
                      className={`relative px-4 sm:px-6 py-2 rounded-full font-display font-bold uppercase tracking-wider text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
                        active
                          ? "bg-[#C6FF00] text-black liquid-pill-btn"
                          : "text-zinc-300 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-sans font-bold ${
                            active
                              ? "bg-black text-[#C6FF00]"
                              : "bg-[#C6FF00]/15 text-[#C6FF00]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const price = plan.prices[cycle];
            const periodLabel =
              cycle === "monthly"
                ? "/month"
                : cycle === "quarterly"
                ? "/3 months"
                : "/year";

            return (
              <RevealOnScroll key={plan.id} delayMs={idx * 80}>
                <div
                  className={`rounded-3xl p-7 sm:p-8 flex flex-col h-full transition-all duration-300 liquid-sheen ${
                    plan.highlighted
                      ? "liquid-glass-volt relative lg:-translate-y-2"
                      : "liquid-glass hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          plan.highlighted
                            ? "bg-[#C6FF00] text-black liquid-pill-btn"
                            : "liquid-glass-nested text-[#FF3B30] border-[#FF3B30]/40"
                        }`}
                      >
                        {plan.highlighted && <Sparkles className="w-3 h-3" />}
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-zinc-300 mb-6 min-h-[40px]">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-white/15">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-4xl sm:text-5xl font-bold text-white">
                        ₹{price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-zinc-300">{periodLabel}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-zinc-200"
                      >
                        <Check className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onOpenTrial(plan.name)}
                    className={`w-full py-3.5 px-5 rounded-full font-display font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      plan.highlighted
                        ? "bg-[#C6FF00] hover:bg-[#d4ff33] text-black liquid-pill-btn"
                        : "liquid-glass-nested hover:bg-white/15 text-white"
                    }`}
                  >
                    Claim Free Trial &amp; Offer
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
