"use client";

import { useState, useMemo } from "react";
import { Calculator, MessageCircle, Flame, Activity, Beef } from "lucide-react";
import { GYM_INFO } from "@/data/gymData";
import RevealOnScroll from "./RevealOnScroll";

type FitnessGoal = "Fat Loss" | "Muscle Gain" | "Maintenance";

export default function CalculatorSection() {
  const [heightCm, setHeightCm] = useState<string>("175");
  const [weightKg, setWeightKg] = useState<string>("76");
  const [age, setAge] = useState<string>("27");
  const [goal, setGoal] = useState<FitnessGoal>("Fat Loss");

  const results = useMemo(() => {
    const h = Math.max(100, Math.min(250, Number(heightCm) || 170));
    const w = Math.max(30, Math.min(220, Number(weightKg) || 70));
    const a = Math.max(14, Math.min(85, Number(age) || 26));

    const heightM = h / 100;
    const bmi = Number((w / (heightM * heightM)).toFixed(1));

    let bmiCategory = "Normal Weight";
    let bmiColor = "text-[#C6FF00]";
    if (bmi < 18.5) {
      bmiCategory = "Underweight";
      bmiColor = "text-[#00F0FF]";
    } else if (bmi >= 25 && bmi < 30) {
      bmiCategory = "Overweight";
      bmiColor = "text-amber-300";
    } else if (bmi >= 30) {
      bmiCategory = "Obese";
      bmiColor = "text-[#FF3B30]";
    }

    const bmr = 10 * w + 6.25 * h - 5 * a + 5;
    const maintenanceCalories = Math.round(bmr * 1.45);

    let targetCalories = maintenanceCalories;
    let proteinPerKg = 1.8;

    if (goal === "Fat Loss") {
      targetCalories = Math.max(1350, maintenanceCalories - 450);
      proteinPerKg = 2.0;
    } else if (goal === "Muscle Gain") {
      targetCalories = maintenanceCalories + 320;
      proteinPerKg = 2.1;
    }

    const proteinGrams = Math.round(w * proteinPerKg);

    return {
      bmi,
      bmiCategory,
      bmiColor,
      targetCalories,
      proteinGrams,
      maintenanceCalories,
    };
  }, [heightCm, weightKg, age, goal]);

  const whatsappMessage = encodeURIComponent(
    `Hi Integrity Gym! I used your website calculator:\n• Height: ${heightCm} cm | Weight: ${weightKg} kg | Age: ${age}\n• Goal: ${goal}\n• Estimated BMI: ${results.bmi} (${results.bmiCategory})\n• Daily Target: ${results.targetCalories} kcal & ${results.proteinGrams}g protein\n\nPlease send me a custom workout plan & free trial details!`
  );

  return (
    <section id="calculators" className="py-20 sm:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#C6FF00] mb-3 px-4 py-1.5 rounded-full liquid-glass-nested">
              <Calculator className="w-4 h-4" />
              Interactive Fitness Blueprint
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white mb-3">
              BMI &amp; Calorie <span className="text-[#C6FF00]">Calculator</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base">
              Dial in your numbers in 10 seconds and get your personalized workout
              roadmap directly from our Viman Nagar coaches.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Layered Liquid Glass Input Panel */}
            <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white mb-6">
                1. Enter Your Metrics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label
                    htmlFor="calc-height"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="calc-height"
                    type="number"
                    min={100}
                    max={250}
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-white font-semibold outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-weight"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="calc-weight"
                    type="number"
                    min={30}
                    max={220}
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-white font-semibold outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="calc-age"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Age (Years)
                  </label>
                  <input
                    id="calc-age"
                    type="number"
                    min={14}
                    max={85}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full liquid-glass-nested focus:border-[#C6FF00] rounded-xl px-4 py-3 text-white font-semibold outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-3">
                  2. Select Fitness Goal
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(["Fat Loss", "Muscle Gain", "Maintenance"] as FitnessGoal[]).map(
                    (g) => {
                      const active = goal === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGoal(g)}
                          className={`py-3.5 px-4 rounded-xl font-display font-bold uppercase tracking-wider text-sm transition-all cursor-pointer ${
                            active
                              ? "bg-[#C6FF00] text-black liquid-pill-btn"
                              : "liquid-glass-nested text-zinc-200 hover:border-white/35"
                          }`}
                        >
                          {g}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <p className="mt-6 text-xs text-zinc-400">
                * Estimates use Mifflin-St Jeor metabolic baselines for moderately active
                adults. Our coaches fine-tune this during your free trial assessment.
              </p>
            </div>

            {/* Layered Liquid Glass Output Panel */}
            <div className="lg:col-span-5 liquid-glass-volt liquid-sheen rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                    Your Daily Blueprint
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C6FF00]/20 text-[#C6FF00] border border-[#C6FF00]/40">
                    {goal}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mb-6">
                  <div className="liquid-glass-nested rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Activity className="w-5 h-5 text-[#C6FF00]" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-300">
                          Estimated BMI
                        </p>
                        <p className={`text-xs font-bold uppercase ${results.bmiColor}`}>
                          {results.bmiCategory}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-3xl font-bold text-white">
                      {results.bmi}
                    </span>
                  </div>

                  <div className="liquid-glass-nested rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Flame className="w-5 h-5 text-[#FF3B30]" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-300">
                          Daily Calorie Target
                        </p>
                        <p className="text-xs text-zinc-400">
                          Maint: {results.maintenanceCalories} kcal
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-3xl font-bold text-[#C6FF00]">
                      {results.targetCalories}{" "}
                      <span className="text-sm font-sans text-zinc-300">kcal</span>
                    </span>
                  </div>

                  <div className="liquid-glass-nested rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Beef className="w-5 h-5 text-[#00F0FF]" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-300">
                          Daily Protein Target
                        </p>
                        <p className="text-xs text-zinc-400">Optimal recovery</p>
                      </div>
                    </div>
                    <span className="font-display text-3xl font-bold text-white">
                      {results.proteinGrams}
                      <span className="text-sm font-sans text-zinc-300"> g/day</span>
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={`${GYM_INFO.whatsappUrl}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 rounded-full bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-sm sm:text-base flex items-center justify-center gap-2 transition-all liquid-pill-btn hover:scale-[1.01]"
              >
                <MessageCircle className="w-5 h-5 stroke-[2.2]" />
                Get a Custom Workout Plan on WhatsApp
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
