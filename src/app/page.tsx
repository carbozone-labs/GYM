"use client";

import { useState } from "react";
import AmbientBackground from "@/components/AmbientBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import TransformationsSection from "@/components/TransformationsSection";
import CalculatorSection from "@/components/CalculatorSection";
import MembershipSection from "@/components/MembershipSection";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import LocationFooter from "@/components/LocationFooter";
import FreeTrialModal from "@/components/FreeTrialModal";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function Home() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<string | undefined>(undefined);

  const openTrialModal = (goal?: string) => {
    setSelectedGoal(goal);
    setTrialOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-white flex flex-col">
      <AmbientBackground />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar onOpenTrial={() => openTrialModal()} />

        <main className="flex-1">
          <HeroSection onOpenTrial={() => openTrialModal()} />
          <ProgramsSection onOpenTrial={openTrialModal} />
          <TransformationsSection
            onOpenTrial={() => openTrialModal("Weight Loss Transformation")}
          />
          <CalculatorSection />
          <MembershipSection onOpenTrial={openTrialModal} />
          <ReviewsCarousel />
        </main>

        <LocationFooter />
        <MobileStickyBar onOpenTrial={() => openTrialModal()} />
      </div>

      <FreeTrialModal
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
        defaultGoal={selectedGoal}
      />
    </div>
  );
}
