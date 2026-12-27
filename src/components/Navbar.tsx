"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Shield, Dumbbell, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenTrial: () => void;
}

const NAV_LINKS = [
  { label: "Programs", href: "#programs" },
  { label: "Transformations", href: "#transformations" },
  { label: "Calculators", href: "#calculators" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenTrial }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const targetHref = hoveredHref ?? activeHref;

  const updatePill = useCallback((href: string | null) => {
    if (!href || !navRef.current) {
      setPillStyle((prev) => ({ ...prev, visible: false }));
      return;
    }

    const linkEl = linkRefs.current[href];
    if (!linkEl) {
      setPillStyle((prev) => ({ ...prev, visible: false }));
      return;
    }

    setPillStyle({
      left: linkEl.offsetLeft,
      width: linkEl.offsetWidth,
      visible: true,
    });
  }, []);

  // Re-measure pill whenever hovered/active link changes or window resizes
  useEffect(() => {
    updatePill(targetHref);
  }, [targetHref, updatePill]);

  useEffect(() => {
    const handleResize = () => updatePill(targetHref);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [targetHref, updatePill]);

  // Scroll & IntersectionObserver sync for active section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveHref(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0,
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto rounded-full pointer-events-auto transition-all duration-300 liquid-glass px-4 sm:px-6 py-2.5 flex items-center justify-between ${
          scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.65)] border-white/20" : ""
        }`}
      >
        {/* Brand Logo */}
        <a
          href="#"
          onClick={() => setActiveHref(null)}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Demo Gym Home"
        >
          <div className="relative flex items-center justify-center w-9 h-9 bg-[#C6FF00] text-black rounded-full liquid-pill-btn group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 stroke-[2.2]" />
            <Dumbbell className="w-3 h-3 absolute stroke-[2.5]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase text-white">
              DEMO <span className="text-[#C6FF00]">GYM</span>
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-zinc-400 font-medium">
              Live Demo Template
            </span>
          </div>
        </a>

        {/* Desktop Nav Links with Shared Sliding Liquid-Glass Pill */}
        <nav
          ref={navRef}
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden md:flex items-center gap-1 relative"
        >
          {/* Shared Sliding Pill Indicator */}
          <span
            aria-hidden="true"
            style={{
              width: `${pillStyle.width}px`,
              transform: `translate3d(${pillStyle.left}px, 0, 0)`,
              opacity: pillStyle.visible ? 1 : 0,
              transition:
                "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
            }}
            className="absolute top-0 bottom-0 left-0 z-0 bg-white/15 backdrop-blur-md border border-white/25 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_16px_rgba(0,0,0,0.25)] pointer-events-none"
          />

          {NAV_LINKS.map((link) => {
            const isHighlighted = targetHref === link.href;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                href={link.href}
                onMouseEnter={() => setHoveredHref(link.href)}
                onClick={() => setActiveHref(link.href)}
                className={`relative z-10 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors duration-200 ${
                  isHighlighted ? "text-white" : "text-zinc-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Glossy Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenTrial}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#C6FF00] hover:bg-[#d4ff33] text-black font-display font-bold uppercase tracking-wider text-xs sm:text-sm px-5 py-2 rounded-full transition-all cursor-pointer liquid-pill-btn hover:scale-[1.03] active:scale-[0.98]"
          >
            Book Free Trial
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-full liquid-glass-nested text-white hover:text-[#C6FF00] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Frosted Dropdown */}
      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2.5 rounded-3xl liquid-glass p-4 space-y-1.5 pointer-events-auto animate-fade-up">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveHref(link.href);
                setMobileOpen(false);
              }}
              className="block py-2.5 px-4 text-sm font-display uppercase tracking-wider text-zinc-200 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenTrial();
            }}
            className="w-full mt-2 bg-[#C6FF00] text-black font-display font-bold uppercase tracking-wider py-3 rounded-full flex items-center justify-center gap-2 liquid-pill-btn"
          >
            Book Free Trial
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}
    </header>
  );
}
