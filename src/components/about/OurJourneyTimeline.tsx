"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { QTM_TIMELINE } from "@/data/qtm";

export function OurJourneyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = QTM_TIMELINE[activeIndex];
  const progressPct = (activeIndex / (QTM_TIMELINE.length - 1)) * 100;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(QTM_TIMELINE.length - 1, prev + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      id="our-journey"
      aria-label="Our Journey Timeline"
      className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              02 · OUR JOURNEY
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.5rem)] font-light leading-[1.05] tracking-[0.02em] text-[#F3F0EA]">
              MILESTONES FROM 1989 TO 2026.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              data-testid="timeline-prev-btn"
              aria-label="Previous milestone"
              className="border border-[#F3F0EA]/20 bg-[#08090B] px-4 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468] disabled:cursor-not-allowed disabled:opacity-35"
            >
              ← PREV
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => Math.min(QTM_TIMELINE.length - 1, prev + 1))
              }
              disabled={activeIndex === QTM_TIMELINE.length - 1}
              data-testid="timeline-next-btn"
              aria-label="Next milestone"
              className="border border-[#F3F0EA]/20 bg-[#08090B] px-4 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468] disabled:cursor-not-allowed disabled:opacity-35"
            >
              NEXT →
            </button>
          </div>
        </motion.div>

        {/* Interactive Horizontal Milestone Rail */}
        <div
          role="tablist"
          aria-label="Quantum Terra Minerals timeline years"
          onKeyDown={handleKeyDown}
          className="relative mt-12"
        >
          {/* Desktop Rail Track */}
          <div className="hidden md:block">
            <div className="relative flex items-center justify-between pt-2 pb-4">
              {/* Background Baseline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 right-4 top-[19px] h-px bg-[#F3F0EA]/15"
              />
              {/* Active Brass Fill */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-[19px] h-px bg-[#C9A468]"
                style={{ width: `calc((100% - 2rem) * ${progressPct / 100})` }}
                transition={{ duration: prefersReduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              />

              {QTM_TIMELINE.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx <= activeIndex;
                return (
                  <button
                    key={item.year}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`timeline-year-${item.year}`}
                    onClick={() => setActiveIndex(idx)}
                    className="group relative z-10 flex flex-col items-center focus:outline-none"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-[#C9A468] bg-[#08090B] shadow-[0_0_20px_rgba(176,141,87,0.45)]"
                          : isPast
                          ? "border-[#B08D57]/75 bg-[#08090B]"
                          : "border-[#8C8578]/45 bg-[#08090B] group-hover:border-[#F3F0EA]/70"
                      }`}
                    >
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-2.5 w-2.5 bg-[#C9A468]"
                            : isPast
                            ? "h-1.5 w-1.5 bg-[#B08D57]"
                            : "h-1.5 w-1.5 bg-[#8C8578]/50 group-hover:bg-[#F3F0EA]"
                        }`}
                      />
                    </span>

                    <span
                      className={`mt-4 font-mono text-xs tracking-[0.22em] transition-colors ${
                        isActive
                          ? "text-[#C9A468]"
                          : "text-[#8C8578] group-hover:text-[#F3F0EA]"
                      }`}
                    >
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Horizontal Year Pill Rail */}
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
            {QTM_TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`timeline-mobile-year-${item.year}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 border px-4 py-2.5 font-mono text-xs tracking-[0.2em] transition-colors ${
                    isActive
                      ? "border-[#C9A468] bg-[#B08D57]/18 text-[#F3F0EA]"
                      : "border-[#F3F0EA]/15 bg-[#08090B] text-[#B5AEA1]"
                  }`}
                >
                  {item.year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Editorial Stage */}
        <div
          role="tabpanel"
          aria-live="polite"
          data-testid="timeline-active-panel"
          className="mt-8 border border-[#F3F0EA]/12 bg-[#08090B] p-8 sm:p-12 lg:p-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.year}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Monumental Year Plate */}
              <div className="lg:col-span-5 lg:border-r lg:border-[#F3F0EA]/10 lg:pr-10">
                <p className="font-mono text-xs tracking-[0.3em] text-[#C9A468] uppercase">
                  MILESTONE {active.index} / 07 · {active.phase}
                </p>
                <div className="mt-3 font-editorial text-[clamp(4.25rem,10vw,7.5rem)] font-light leading-none tracking-[0.02em] text-[#F3F0EA]">
                  {active.year}
                </div>
              </div>

              {/* Milestone Detail Copy */}
              <div className="lg:col-span-7">
                <h3 className="font-editorial text-3xl font-light leading-snug text-[#F3F0EA] sm:text-4xl">
                  {active.title}.
                </h3>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B5AEA1]">
                  {active.summary}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Complete 7-Milestone Scannable Archive Index */}
        <div className="mt-8 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-7">
          {QTM_TIMELINE.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                data-testid={`timeline-card-${item.year}`}
                className={`group flex flex-col justify-between p-5 text-left transition-colors duration-300 ${
                  isActive
                    ? "bg-[#14161A] ring-1 ring-inset ring-[#C9A468]/60"
                    : "bg-[#08090B] hover:bg-[#0E1015]"
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-xs tracking-[0.22em] ${
                      isActive ? "text-[#C9A468]" : "text-[#8C8578]"
                    }`}
                  >
                    {item.year}
                  </span>
                  <p
                    className={`mt-2.5 text-xs leading-relaxed transition-colors ${
                      isActive
                        ? "text-[#F3F0EA]"
                        : "text-[#B5AEA1] group-hover:text-[#F3F0EA]"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-4 block h-px transition-all duration-300 ${
                    isActive ? "w-full bg-[#C9A468]" : "w-6 bg-[#F3F0EA]/15 group-hover:w-10"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
