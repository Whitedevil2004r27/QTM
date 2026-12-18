"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { QTM_INDUSTRIES } from "@/data/qtm";

const HOME_TO_INDUSTRY_SLUG: Record<string, string> = {
  ceramics: "ceramic",
  paper: "paper",
  "paints-coatings": "paint-coating",
  "rubber-polymers": "rubber",
  fiberglass: "fiberglass",
  "foundry-metallurgy": "foundry",
  glass: "ceramic",
  construction: "construction-chemicals",
  "agriculture-cosmetics": "agriculture",
};

interface IndustriesSectionProps {
  onEnquireIndustry: (industryName: string) => void;
}

export function IndustriesSection({ onEnquireIndustry }: IndustriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSector = QTM_INDUSTRIES[activeIndex];

  const scrollToMinerals = () => {
    const el = document.getElementById("minerals");
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({ top: targetY, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      id="industries"
      aria-label="Industries Served"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              03 · INDUSTRIES
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              ONE MINERAL. MULTIPLE POSSIBILITIES.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1] lg:text-right">
              Engineered mineral consistency supporting performance, rheology, thermal resistance, and structural integrity across core global manufacturing sectors.
            </p>
            <Link
              href="/industries"
              data-testid="home-explore-all-industries"
              className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
            >
              EXPLORE ALL 20 INDUSTRIES →
            </Link>
          </div>
        </motion.div>

        {/* Mobile / Tablet Horizontal Selector Pills (clean hidden scrollbar) */}
        <div className="mt-8 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {QTM_INDUSTRIES.map((sector, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                data-testid={`industry-pill-${sector.slug}`}
                className={`shrink-0 border px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "border-[#C9A468] bg-[#B08D57]/15 text-[#F3F0EA]"
                    : "border-[#F3F0EA]/15 bg-[#14161A]/60 text-[#B5AEA1]"
                }`}
              >
                {sector.index} · {sector.name}
              </button>
            );
          })}
        </div>

        {/* Two-Pane Architectural Editorial Grid */}
        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Vertical Sector Index */}
          <div className="hidden flex-col border-t border-[#F3F0EA]/10 lg:col-span-5 lg:flex">
            {QTM_INDUSTRIES.map((sector, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-testid={`industry-tab-${sector.slug}`}
                  className={`group flex items-center justify-between border-b border-[#F3F0EA]/10 py-4 text-left transition-all duration-300 ${
                    active ? "pl-4" : "hover:pl-2"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] ${
                        active ? "text-[#C9A468]" : "text-[#8C8578]"
                      }`}
                    >
                      {sector.index}
                    </span>
                    <span
                      className={`font-sans text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                        active
                          ? "text-[#F3F0EA]"
                          : "text-[#B5AEA1] group-hover:text-[#F3F0EA]"
                      }`}
                    >
                      {sector.name}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-xs transition-transform duration-300 ${
                      active
                        ? "translate-x-0 text-[#C9A468]"
                        : "-translate-x-1 text-[#8C8578]/40 group-hover:translate-x-0 group-hover:text-[#B5AEA1]"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Application Spotlight Panel */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full min-h-[380px] flex-col justify-between border border-[#F3F0EA]/12 bg-[#14161A]/55 p-8 sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-20"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(176,141,87,0.45), transparent 70%)",
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSector.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-1 flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs tracking-[0.28em] text-[#C9A468] uppercase">
                        SECTOR {activeSector.index} / 09
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.22em] text-[#8C8578] uppercase">
                        APPLICATION OVERVIEW
                      </span>
                    </div>

                    <h3 className="mt-6 font-editorial text-3xl font-light tracking-[0.02em] text-[#F3F0EA] sm:text-5xl">
                      {activeSector.name}
                    </h3>

                    <p className="mt-3 font-mono text-xs tracking-[0.22em] text-[#C9A468] uppercase">
                      {activeSector.tagline}
                    </p>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D3C9]">
                      {activeSector.description}
                    </p>

                    <div className="mt-9 border-t border-[#F3F0EA]/10 pt-6">
                      <p className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                        SUPPORTING QTM MINERALS
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-2.5">
                        {activeSector.keyMinerals.map((mineralName) => (
                          <button
                            key={mineralName}
                            type="button"
                            onClick={scrollToMinerals}
                            className="border border-[#B08D57]/40 bg-[#08090B]/70 px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                          >
                            {mineralName}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/10 pt-6">
                    <button
                      type="button"
                      onClick={() => onEnquireIndustry(activeSector.name)}
                      className="group inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
                    >
                      <span>DISCUSS {activeSector.name.toUpperCase()} SUPPLY</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </button>

                    <Link
                      href={`/industries/${
                        HOME_TO_INDUSTRY_SLUG[activeSector.slug] ?? "ceramic"
                      }`}
                      className="font-mono text-[11px] tracking-[0.18em] text-[#B5AEA1] uppercase transition-colors hover:text-[#C9A468]"
                    >
                      EXPLORE SECTOR PAGE →
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
