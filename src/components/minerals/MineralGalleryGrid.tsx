"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { QTM_MINERAL_GALLERY } from "@/data/qtm";

interface MineralGalleryGridProps {
  activeIndex: number;
  onQuickPreview: (index: number) => void;
}

export function MineralGalleryGrid({
  activeIndex,
  onQuickPreview,
}: MineralGalleryGridProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="mineral-collection"
      aria-label="Core Mineral Collection"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              01 · CORE MINERAL COLLECTION
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.5rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              SIX CURATED INDUSTRIAL SPECIMENS.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Open any specimen to view its dedicated mineral detail page, general industrial applications, and technical enquiry options.
          </p>
        </motion.div>

        {/* Curated 6-Specimen Scientific Gallery Grid (Preserving Approved Visual Direction) */}
        <div className="mt-12 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-3">
          {QTM_MINERAL_GALLERY.map((mineral, idx) => {
            const isPreviewed = idx === activeIndex;
            return (
              <motion.article
                key={mineral.id}
                data-testid={`gallery-card-${mineral.slug}`}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => onQuickPreview(idx)}
                className={`group relative flex flex-col transition-colors duration-500 ${
                  isPreviewed
                    ? "bg-[#11141A]"
                    : "bg-[#08090B] hover:bg-[#0D0F14]"
                }`}
              >
                {/* Hover / Active Brass Top Indicator */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-[#C9A468] transition-transform duration-500 ${
                    isPreviewed ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                {/* Distinct High-Resolution Specimen Plate Linking Directly to /minerals/[slug] */}
                <Link
                  href={`/minerals/${mineral.slug}`}
                  aria-label={`Explore ${mineral.name}`}
                  className="relative block aspect-[4/4.3] w-full overflow-hidden bg-[#08090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A468]"
                >
                  <Image
                    src={mineral.image}
                    alt={mineral.imageAlt}
                    fill
                    className={`object-cover transition-transform duration-700 ease-out ${
                      prefersReduced ? "" : "group-hover:scale-105"
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/15 to-transparent" />

                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.28em] text-[#C9A468]">
                      {mineral.index}
                    </span>
                  </div>
                </Link>

                {/* Editorial Monograph Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                      {mineral.category}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-light tracking-[0.02em] text-[#F3F0EA] sm:text-3xl">
                      <Link
                        href={`/minerals/${mineral.slug}`}
                        className="transition-colors hover:text-[#C9A468] focus:outline-none focus-visible:underline"
                      >
                        {mineral.name}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                      {mineral.gallerySummary}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#F3F0EA]/10 pt-5">
                    <Link
                      href={`/minerals/${mineral.slug}`}
                      data-testid={`explore-mineral-${mineral.slug}`}
                      className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#C9A468] uppercase transition-colors group-hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
                    >
                      <span>EXPLORE MINERAL</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
