"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface IndustriesHeroSectionProps {
  onExploreIndustries: () => void;
}

export function IndustriesHeroSection({
  onExploreIndustries,
}: IndustriesHeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", prefersReduced ? "0%" : "14%"]
  );
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1.03, prefersReduced ? 1.03 : 1.1]
  );

  return (
    <section
      ref={heroRef}
      aria-label="Industries & Applications Hero"
      className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden bg-[#08090B]"
    >
      {/* Cinematic Industrial Material Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/industries/refractory.jpg"
            alt=""
            fill
            priority
            className="object-cover object-right opacity-50"
            sizes="100vw"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/96 via-[#08090B]/78 via-52% to-[#08090B]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/85 via-transparent via-30% to-[#08090B]" />
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 46% 52% at 24% 55%, rgba(176,141,87,0.12) 0%, rgba(8,9,11,0) 70%)",
          }}
        />
      </div>

      {/* Fixed Navbar Spacer */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-14 sm:px-10 sm:py-20">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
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
            <span className="text-[#C9A468]">INDUSTRIES &amp; APPLICATIONS</span>
          </nav>

          <h1 className="mt-7 font-editorial text-[clamp(3rem,6.3vw,5.45rem)] font-light leading-[0.96] tracking-[0.02em] text-[#F3F0EA] drop-shadow-[0_12px_32px_rgba(8,9,11,0.75)]">
            MINERAL SOLUTIONS.
            <span className="mt-2 block text-[#C9A468]">
              INDUSTRIAL POSSIBILITIES.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#E3DED5]/90 sm:text-lg">
            Explore the industries and applications connected with Quantum Terra Minerals&apos; industrial mineral portfolio.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreIndustries}
              data-testid="industries-hero-cta"
              className="group relative overflow-hidden border border-[#C9A468] bg-[#B08D57] px-8 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F0EA]"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>EXPLORE INDUSTRIES</span>
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </span>
            </button>

            <Link
              href="/minerals"
              className="border border-[#F3F0EA]/25 bg-[#08090B]/65 px-8 py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:text-[#C9A468]"
            >
              MINERAL GALLERY →
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-10 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/15 pt-5 font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase">
          <span>QUANTUM TERRA MINERALS™ · INDUSTRIAL APPLICATIONS</span>
          <span className="text-[#C9A468]">20 APPLICATION SECTORS · 06 CORE MINERALS</span>
        </div>
      </div>
    </section>
  );
}
