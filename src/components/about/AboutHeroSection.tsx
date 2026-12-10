"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function AboutHeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle camera push/drift on scroll (disabled when user prefers reduced motion)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", prefersReduced ? "0%" : "14%"]);
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1.04, prefersReduced ? 1.04 : 1.12]
  );

  const scrollToStory = () => {
    const el = document.getElementById("our-story");
    if (!el) return;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({ top: targetY, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <section
      ref={heroRef}
      aria-label="About Quantum Terra Minerals Hero"
      className="relative flex min-h-[92dvh] flex-col justify-between overflow-hidden bg-[#08090B]"
    >
      {/* Full-Bleed Geological Landscape Background with Subtle Camera Drift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["0%", "-1.2%", "0%"],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 24,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/editorial/gujarat-geology.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-70"
            sizes="100vw"
          />
        </motion.div>

        {/* Cinematic Dark Luxury Directional & Horizon Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/95 via-[#08090B]/68 via-50% to-[#08090B]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/80 via-transparent via-30% to-[#08090B]" />
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 44% 52% at 24% 56%, rgba(176,141,87,0.12) 0%, rgba(8,9,11,0) 70%)",
          }}
        />
      </div>

      {/* Fixed Header Spacer */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-16 sm:px-10 sm:py-24">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Breadcrumb / Context Eyebrow */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.28em] uppercase"
          >
            <Link
              href="/#explore-qtm"
              className="text-[#8C8578] transition-colors hover:text-[#F3F0EA]"
            >
              HOME
            </Link>
            <span className="text-[#B08D57]" aria-hidden="true">
              /
            </span>
            <span className="text-[#C9A468]">ABOUT QTM</span>
          </nav>

          <h1 className="mt-7 font-editorial text-[clamp(3rem,6.5vw,5.6rem)] font-light leading-[0.96] tracking-[0.02em] text-[#F3F0EA] drop-shadow-[0_12px_32px_rgba(8,9,11,0.75)]">
            A LEGACY BUILT
            <span className="mt-2 block text-[#C9A468]">BENEATH THE SURFACE.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#E3DED5]/90 sm:text-lg">
            Since 1989, Quantum Terra Minerals has developed its presence in industrial minerals, connecting mineral resources with the needs of diverse industries.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={scrollToStory}
              data-testid="about-hero-scroll-story"
              className="group inline-flex items-center gap-3 border-b border-[#C9A468] pb-2 font-mono text-xs tracking-[0.26em] text-[#C9A468] uppercase transition-colors hover:border-[#F3F0EA] hover:text-[#F3F0EA] focus:outline-none"
            >
              <span>DISCOVER OUR STORY</span>
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-10 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/15 pt-5 font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase">
          <span>QUANTUM TERRA MINERALS™ · ESTABLISHED 1989</span>
          <span className="text-[#C9A468]">GUJARAT, INDIA</span>
        </div>
      </div>
    </section>
  );
}
