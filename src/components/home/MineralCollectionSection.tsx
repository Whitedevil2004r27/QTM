"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { QTM_MINERALS, type MineralCategory } from "@/data/qtm";

interface MineralCollectionSectionProps {
  onEnquireMineral: (mineralName: string) => void;
}

export function MineralCollectionSection({
  onEnquireMineral,
}: MineralCollectionSectionProps) {
  const [selected, setSelected] = useState<MineralCategory | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="minerals"
      aria-label="Mineral Collection"
      className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-24 sm:py-32"
    >
      {/* Anchor target for Step 01's "DISCOVER OUR MINERALS" CTA */}
      <div id="discover-minerals" className="relative -top-20" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              02 · MINERAL COLLECTION
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              THE MATERIALS BEHIND INDUSTRIAL PROGRESS.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B5AEA1]">
            Six core industrial and performance mineral families—responsibly sourced and processed to support global manufacturing.
          </p>
        </motion.div>

        {/* Architectural Editorial Monograph Grid */}
        <div className="mt-12 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-3">
          {QTM_MINERALS.map((mineral, idx) => (
            <motion.article
              key={mineral.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.03 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col bg-[#08090B] transition-colors duration-500 hover:bg-[#0D0F13]"
            >
              {/* Tall Dark-Studio Specimen Image */}
              <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#08090B]">
                <Image
                  src={mineral.image}
                  alt={mineral.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/15 to-transparent" />
                <span className="absolute left-6 top-6 font-mono text-xs tracking-[0.28em] text-[#C9A468]">
                  {mineral.index}
                </span>
              </div>

              {/* Editorial Monograph Copy */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-[#8C8578] uppercase">
                    {mineral.subtitle}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-light tracking-[0.02em] text-[#F3F0EA] sm:text-3xl">
                    {mineral.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                    {mineral.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#F3F0EA]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(mineral)}
                    data-testid={`explore-mineral-${mineral.slug}`}
                    className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#C9A468] uppercase transition-colors group-hover:text-[#F3F0EA] focus:outline-none"
                  >
                    <span>EXPLORE MINERAL</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Mineral Monograph Slide-Over Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} overview`}
            data-testid="mineral-detail-drawer"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.button
              type="button"
              aria-label="Close mineral overview backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-[#08090B]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#F3F0EA]/15 bg-[#0B0D11]"
            >
              <div className="relative h-72 w-full shrink-0 overflow-hidden bg-[#08090B] sm:h-80">
                <Image
                  src={selected.image}
                  alt={selected.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 576px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  data-testid="close-mineral-drawer"
                  aria-label="Close mineral drawer"
                  className="absolute right-5 top-5 border border-[#F3F0EA]/25 bg-[#08090B]/80 px-3.5 py-2 font-mono text-xs tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                >
                  CLOSE ×
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
                <div>
                  <p className="font-mono text-xs tracking-[0.28em] text-[#C9A468] uppercase">
                    MINERAL {selected.index} · {selected.subtitle}
                  </p>
                  <h3 className="mt-3 font-editorial text-4xl font-light tracking-[0.02em] text-[#F3F0EA]">
                    {selected.name}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-[#D8D3C9]">
                    {selected.summary}
                  </p>

                  <div className="mt-7 border-t border-[#F3F0EA]/10 pt-6">
                    <p className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                      CHARACTERISTICS &amp; FORM
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                      {selected.mineralogicalNotes}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#F3F0EA]/10 pt-6">
                    <p className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                      PRIMARY APPLICATION SECTORS
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.primarySectors.map((sector) => (
                        <span
                          key={sector}
                          className="border border-[#F3F0EA]/15 bg-[#14161A] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#F3F0EA]/85 uppercase"
                        >
                          {sector}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-9 border-t border-[#F3F0EA]/10 pt-6">
                  <button
                    type="button"
                    data-testid="drawer-request-enquiry"
                    onClick={() => {
                      const mineralName = selected.name;
                      setSelected(null);
                      onEnquireMineral(mineralName);
                    }}
                    className="w-full border border-[#C9A468] bg-[#B08D57] px-6 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
                  >
                    REQUEST ENQUIRY FOR {selected.name} →
                  </button>
                  <p className="mt-3 text-center font-mono text-[10px] tracking-[0.18em] text-[#8C8578] uppercase">
                    Dedicated mineral detail pages are scheduled for a subsequent step.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
