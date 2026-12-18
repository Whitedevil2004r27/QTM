"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { QTM_MINERALS } from "@/data/qtm";

interface MineralCollectionSectionProps {
  onEnquireMineral: (mineralName: string) => void;
}

export function MineralCollectionSection({
  onEnquireMineral,
}: MineralCollectionSectionProps) {
  void onEnquireMineral;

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

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-[#B5AEA1] lg:text-right">
              Six core industrial mineral categories—select any mineral to view its dedicated detail experience.
            </p>
            <Link
              href="/minerals"
              data-testid="home-open-mineral-gallery"
              className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
            >
              VIEW FULL MINERAL GALLERY →
            </Link>
          </div>
        </motion.div>

        {/* Architectural Editorial Monograph Grid (Preserving Approved Visual Direction) */}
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
              className="qtm-mineral-card group relative flex flex-col bg-[#08090B] transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1 hover:bg-[#0D0F13]"
            >
              {/* Tall Dark-Studio Specimen Image Linking Directly to /minerals/[slug] */}
              <Link
                href={`/minerals/${mineral.slug}`}
                aria-label={`Explore ${mineral.name}`}
                className="relative block aspect-[4/4.6] w-full overflow-hidden bg-[#08090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A468]"
              >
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
              </Link>

              {/* Editorial Monograph Copy */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-[#8C8578] uppercase">
                    {mineral.subtitle}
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
                    {mineral.summary}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#F3F0EA]/10 pt-5">
                  <Link
                    href={`/minerals/${mineral.slug}`}
                    data-testid={`explore-mineral-${mineral.slug}`}
                    className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#C9A468] uppercase transition-colors group-hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
                  >
                    <span>EXPLORE MINERAL</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
