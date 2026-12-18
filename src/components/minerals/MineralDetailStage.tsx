"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { QTM_MINERAL_GALLERY } from "@/data/qtm";

interface MineralDetailStageProps {
  activeIndex: number;
  direction: 1 | -1;
  onSelectIndex: (index: number) => void;
  onRequestSpecification: (mineralName: string) => void;
  onRequestSample: (mineralName: string) => void;
  onContactTechnical: (mineralName: string) => void;
}

export function MineralDetailStage({
  activeIndex,
  direction,
  onSelectIndex,
  onRequestSpecification,
  onRequestSample,
  onContactTechnical,
}: MineralDetailStageProps) {
  const prefersReduced = useReducedMotion();
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mountedRef = useRef(false);
  const mineral = QTM_MINERAL_GALLERY[activeIndex];

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    const pill = pillRefs.current[activeIndex];
    if (pill && pill.offsetParent !== null) {
      pill.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex, prefersReduced]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onSelectIndex((activeIndex + 1) % QTM_MINERAL_GALLERY.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onSelectIndex(
        (activeIndex - 1 + QTM_MINERAL_GALLERY.length) %
          QTM_MINERAL_GALLERY.length
      );
    }
  };

  return (
    <section
      id="mineral-detail"
      aria-label="Interactive Mineral Preview"
      className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Top Switcher Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              02 · SPECIMEN OVERVIEW STAGE
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              COMPARE ACROSS THE COLLECTION.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onSelectIndex(
                  (activeIndex - 1 + QTM_MINERAL_GALLERY.length) %
                    QTM_MINERAL_GALLERY.length
                )
              }
              data-testid="detail-prev-btn"
              aria-label="Previous mineral specimen"
              className="border border-[#F3F0EA]/20 bg-[#08090B] px-4 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
            >
              ← PREV
            </button>
            <span
              data-testid="detail-step-counter"
              className="min-w-[66px] text-center font-mono text-xs tracking-[0.2em] text-[#B5AEA1]"
            >
              {mineral.index} / 06
            </span>
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex + 1) % QTM_MINERAL_GALLERY.length)
              }
              data-testid="detail-next-btn"
              aria-label="Next mineral specimen"
              className="border border-[#F3F0EA]/20 bg-[#08090B] px-4 py-2.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
            >
              NEXT →
            </button>
          </div>
        </div>

        {/* Interactive Specimen Selector Rail (Desktop & Mobile) */}
        <div
          role="tablist"
          aria-label="Select mineral specimen overview"
          onKeyDown={handleKeyDown}
          className="mt-8 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {QTM_MINERAL_GALLERY.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`detail-tab-${item.slug}`}
                onClick={() => onSelectIndex(idx)}
                className={`shrink-0 border px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468] ${
                  active
                    ? "border-[#C9A468] bg-[#B08D57]/18 text-[#F3F0EA]"
                    : "border-[#F3F0EA]/15 bg-[#08090B] text-[#B5AEA1] hover:border-[#F3F0EA]/35 hover:text-[#F3F0EA]"
                }`}
              >
                {item.index} · {item.name}
              </button>
            );
          })}
        </div>

        {/* Main Specimen Showcase Workbench */}
        <div
          role="tabpanel"
          aria-live="polite"
          data-testid="mineral-detail-panel"
          className="relative mt-8 overflow-hidden border border-[#F3F0EA]/12 bg-[#08090B]"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-gradient-to-r from-[#B08D57] to-[#C9A468]"
            initial={false}
            animate={{
              scaleX: (activeIndex + 1) / QTM_MINERAL_GALLERY.length,
            }}
            transition={{
              duration: prefersReduced ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={mineral.id}
              custom={direction}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 24 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -18 }
              }
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-12"
            >
              {/* Left: Large Museum-Framed Specimen Photography */}
              <div className="relative flex flex-col justify-between border-b border-[#F3F0EA]/10 bg-[#0B0D11] lg:col-span-5 lg:border-b-0 lg:border-r">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#08090B] lg:min-h-[520px] lg:flex-1">
                  <Image
                    src={mineral.image}
                    alt={mineral.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/92 via-transparent to-[#08090B]/25" />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#C9A468]/60"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#C9A468]/60"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="font-mono text-[10px] tracking-[0.26em] text-[#C9A468] uppercase">
                      SPECIMEN {mineral.index} / 06
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA]/85 uppercase">
                      {mineral.category}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Factual Overview & Direct Link to Dedicated Detail Page */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs tracking-[0.28em] text-[#C9A468] uppercase">
                      MINERAL {mineral.index} · {mineral.category}
                    </p>
                    <Link
                      href={`/minerals/${mineral.slug}`}
                      data-testid="stage-open-full-page"
                      className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase underline decoration-[#B08D57]/60 underline-offset-4 transition-colors hover:text-[#F3F0EA]"
                    >
                      OPEN DEDICATED PAGE →
                    </Link>
                  </div>

                  <h3
                    data-testid="detail-mineral-name"
                    className="mt-3 font-editorial text-4xl font-light tracking-[0.02em] text-[#F3F0EA] sm:text-5xl"
                  >
                    {mineral.name}
                  </h3>

                  <div className="mt-6">
                    <h4 className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                      FACTUAL OVERVIEW
                    </h4>
                    <p className="mt-3 text-base leading-relaxed text-[#E3DED5]">
                      {mineral.overview}
                    </p>
                  </div>

                  {/* General Industrial Applications */}
                  <div className="mt-7 border-t border-[#F3F0EA]/10 pt-7">
                    <h4 className="font-mono text-[11px] tracking-[0.24em] text-[#C9A468] uppercase">
                      TYPICAL INDUSTRIAL APPLICATIONS (GENERAL CONTEXT)
                    </h4>
                    <ul className="mt-4 grid gap-2.5 text-sm leading-relaxed text-[#B5AEA1] sm:grid-cols-2">
                      {mineral.typicalApplications.map((app) => (
                        <li key={app} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C9A468]"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 font-mono text-[10px] text-[#8C8578]">
                      {mineral.applicationContextNote}
                    </p>
                  </div>

                  {/* Verified Specifications Boundary */}
                  <div className="mt-7 grid gap-4 border-t border-[#F3F0EA]/10 pt-7 sm:grid-cols-2">
                    <div className="border border-[#F3F0EA]/10 bg-[#101216] p-4">
                      <h4 className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                        AVAILABLE QTM GRADES
                      </h4>
                      <p
                        data-testid="detail-grades-note"
                        className="mt-2 text-sm text-[#D8D3C9]"
                      >
                        {mineral.availableGradesNote}
                      </p>
                    </div>

                    <div className="border border-[#F3F0EA]/10 bg-[#101216] p-4">
                      <h4 className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                        TECHNICAL SPECIFICATIONS
                      </h4>
                      <p
                        data-testid="detail-docs-note"
                        className="mt-2 text-sm text-[#D8D3C9]"
                      >
                        {mineral.technicalSpecificationsNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-9 space-y-3 border-t border-[#F3F0EA]/10 pt-7">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onRequestSpecification(mineral.name)}
                      data-testid="detail-request-specification"
                      className="flex-1 border border-[#C9A468] bg-[#B08D57] px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
                    >
                      REQUEST SPECIFICATIONS →
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestSample(mineral.name)}
                      data-testid="detail-request-sample"
                      className="flex-1 border border-[#F3F0EA]/25 bg-[#14161A] px-6 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                    >
                      REQUEST SAMPLE
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onContactTechnical(mineral.name)}
                    data-testid="detail-contact-technical"
                    className="w-full border border-[#F3F0EA]/15 bg-[#0D0F13] px-5 py-3 font-mono text-[11px] tracking-[0.2em] text-[#D8D3C9] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                  >
                    CONTACT TECHNICAL TEAM →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
