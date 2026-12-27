"use client";

export default function AmbientBackground() {
  return (
    <>
      {/* Fixed Ambient Fluid Orbs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#050507]"
      >
        {/* Top-Right Electric Lime Orb */}
        <div className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#C6FF00] blur-[120px] animate-orb-1" />

        {/* Mid-Left Cyan Glow Orb */}
        <div className="absolute top-[30%] -left-36 w-[500px] h-[500px] rounded-full bg-[#00F0FF] blur-[120px] animate-orb-2" />

        {/* Mid-Right Subtle Violet / Crimson Accent Orb */}
        <div className="absolute top-[58%] right-[-10%] w-[460px] h-[460px] rounded-full bg-[#7C3AED] blur-[120px] animate-orb-3" />

        {/* Bottom-Left Electric Lime + Crimson Blend */}
        <div className="absolute -bottom-32 left-[18%] w-[480px] h-[480px] rounded-full bg-[#FF3B30] blur-[120px] animate-orb-2" />
        <div className="absolute bottom-[10%] right-[22%] w-[420px] h-[420px] rounded-full bg-[#C6FF00] blur-[120px] animate-orb-1" />
      </div>

      {/* Ultra-subtle Frosted Glass Noise / Grain Texture Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}
