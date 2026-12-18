"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { QTM_MINERAL_GALLERY } from "@/data/qtm";

interface MineralsHeroSectionProps {
  onExploreCollection: () => void;
}

export function MineralsHeroSection({
  onExploreCollection,
}: MineralsHeroSectionProps) {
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
      aria-label="Minerals Explorer Hero"
      className="relative flex min-h-[92dvh] flex-col justify-between overflow-hidden bg-[#08090B]"
    >
      {/* Atmospheric Dark Scientific Gallery Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]"
      >
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/minerals/kaolin.jpg"
            alt=""
            fill
            priority
            className="object-cover object-right opacity-45"
            sizes="100vw"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/96 via-[#08090B]/78 via-52% to-[#08090B]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/85 via-transparent via-30% to-[#08090B]" />
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 46% 52% at 24% 54%, rgba(176,141,87,0.12) 0%, rgba(8,9,11,0) 70%)",
          }}
        />
      </div>

      {/* Fixed Header Spacer */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Main Gallery Hero Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial Hero Statement */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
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
              <span className="text-[#C9A468]">THE MINERAL GALLERY</span>
            </nav>

            <h1 className="mt-7 font-editorial text-[clamp(3rem,6.3vw,5.4rem)] font-light leading-[0.96] tracking-[0.02em] text-[#F3F0EA] drop-shadow-[0_12px_32px_rgba(8,9,11,0.75)]">
              DISCOVER THE MATERIALS
              <span className="mt-2 block text-[#C9A468]">
                THAT SHAPE INDUSTRY.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#E3DED5]/90 sm:text-lg">
              Explore QTM&apos;s range of industrial minerals and discover materials developed to serve diverse manufacturing applications.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCollection}
                data-testid="minerals-hero-cta"
                className="group relative overflow-hidden border border-[#C9A468] bg-[#B08D57] px-8 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F0EA]"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <span>EXPLORE THE COLLECTION</span>
                  <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                    ↓
                  </span>
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right: Curated Scientific Gallery Specimen Ledger (Direct Individual Links) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="border border-[#F3F0EA]/12 bg-[#0B0D11]/82 p-7 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#F3F0EA]/10 pb-4 font-mono text-[10px] tracking-[0.26em] uppercase">
                <span className="text-[#C9A468]">CURATED EXHIBITION INDEX</span>
                <span className="text-[#8C8578]">06 SPECIMENS</span>
              </div>

              <div className="mt-3 divide-y divide-[#F3F0EA]/10">
                {QTM_MINERAL_GALLERY.map((mineral) => (
                  <Link
                    key={mineral.id}
                    href={`/minerals/${mineral.slug}`}
                    data-testid={`hero-index-${mineral.slug}`}
                    className="group flex w-full items-center justify-between py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#C9A468]">
                        {mineral.index}
                      </span>
                      <div>
                        <span className="block font-editorial text-xl font-light text-[#D8D3C9] transition-colors group-hover:text-[#F3F0EA]">
                          {mineral.name}
                        </span>
                        <span className="block font-mono text-[9px] tracking-[0.2em] text-[#8C8578] uppercase">
                          {mineral.category}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#C9A468] opacity-65 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gallery Metadata Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-10 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/15 pt-5 font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase">
          <span>THE MINERAL GALLERY · INDUSTRIAL &amp; PERFORMANCE MINERALS</span>
          <span className="text-[#C9A468]">06 CORE CATEGORIES · 06 BRANDED LINES</span>
        </div>
      </div>
    </section>
  );
}
