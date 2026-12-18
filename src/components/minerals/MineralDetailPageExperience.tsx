"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  QTM_MINERAL_GALLERY,
  type MineralExplorerDetail,
} from "@/data/qtm";
import { QTM_INDUSTRIES_CATALOG } from "@/data/industries";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";

interface MineralDetailPageExperienceProps {
  mineral: MineralExplorerDetail;
}

export function MineralDetailPageExperience({
  mineral,
}: MineralDetailPageExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [enquiry, setEnquiry] = useState<{
    open: boolean;
    purpose: string;
  }>({ open: false, purpose: "" });

  const currentIdx = QTM_MINERAL_GALLERY.findIndex(
    (m) => m.slug === mineral.slug
  );
  const prevMineral =
    QTM_MINERAL_GALLERY[
      (currentIdx - 1 + QTM_MINERAL_GALLERY.length) %
        QTM_MINERAL_GALLERY.length
    ];
  const nextMineral =
    QTM_MINERAL_GALLERY[(currentIdx + 1) % QTM_MINERAL_GALLERY.length];
  const otherMinerals = QTM_MINERAL_GALLERY.filter(
    (m) => m.slug !== mineral.slug
  );

  const openEnquiry = (purpose: string) => {
    setEnquiry({ open: true, purpose });
  };

  return (
    <motion.main
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#08090B] text-[#F3F0EA]"
    >
      <HomepageNavbar
        mode="minerals"
        onOpenEnquiry={() => openEnquiry("Mineral Enquiry")}
      />

      {/* Fixed Header Spacer */}
      <div className="h-20" aria-hidden="true" />

      {/* Top Navigation & Breadcrumb Strip */}
      <div className="border-b border-[#F3F0EA]/10 bg-[#0B0D11]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
          <Link
            href="/minerals"
            data-testid="back-to-minerals"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            <span>BACK TO MINERALS</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#8C8578] uppercase"
          >
            <Link
              href="/#explore-qtm"
              className="transition-colors hover:text-[#F3F0EA]"
            >
              HOME
            </Link>
            <span className="text-[#B08D57]" aria-hidden="true">
              /
            </span>
            <Link
              href="/minerals"
              className="transition-colors hover:text-[#F3F0EA]"
            >
              MINERALS
            </Link>
            <span className="text-[#B08D57]" aria-hidden="true">
              /
            </span>
            <span className="text-[#F3F0EA]">{mineral.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Editorial Mineral Specimen Detail */}
      <section
        aria-label={`${mineral.name} Specimen Details`}
        className="relative py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Large Museum-Framed Specimen Photograph */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-[#F3F0EA]/12 bg-[#0D0F13]">
                <Image
                  src={mineral.image}
                  alt={mineral.imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-transparent to-[#08090B]/25" />

                {/* Architectural Brass Registration Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#C9A468]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#C9A468]/65"
                />

                <div className="absolute inset-x-0 bottom-0 border-t border-[#F3F0EA]/10 bg-[#08090B]/75 px-6 py-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase">
                    <span className="text-[#C9A468]">
                      SPECIMEN {mineral.index} / 06
                    </span>
                    <span className="text-[#B5AEA1]">{mineral.category}</span>
                  </div>
                </div>
              </div>

              {/* Prev / Next Specimen Step Links */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  href={`/minerals/${prevMineral.slug}`}
                  data-testid="detail-prev-mineral-link"
                  className="border border-[#F3F0EA]/12 bg-[#101216] px-4 py-3 font-mono text-[10px] tracking-[0.18em] text-[#B5AEA1] uppercase transition-colors hover:border-[#C9A468] hover:text-[#F3F0EA]"
                >
                  <span className="block text-[9px] text-[#8C8578]">
                    ← PREVIOUS
                  </span>
                  <span className="mt-1 block truncate text-[#F3F0EA]">
                    {prevMineral.name}
                  </span>
                </Link>

                <Link
                  href={`/minerals/${nextMineral.slug}`}
                  data-testid="detail-next-mineral-link"
                  className="border border-[#F3F0EA]/12 bg-[#101216] px-4 py-3 text-right font-mono text-[10px] tracking-[0.18em] text-[#B5AEA1] uppercase transition-colors hover:border-[#C9A468] hover:text-[#F3F0EA]"
                >
                  <span className="block text-[9px] text-[#8C8578]">
                    NEXT →
                  </span>
                  <span className="mt-1 block truncate text-[#F3F0EA]">
                    {nextMineral.name}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Editorial Dossier & Verified Specification Boundaries */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-xs tracking-[0.3em] text-[#C9A468] uppercase">
                MINERAL {mineral.index} · {mineral.category}
              </p>

              <h1
                data-testid="mineral-page-heading"
                className="mt-4 font-editorial text-[clamp(2.6rem,5.2vw,4.5rem)] font-light leading-[1.02] tracking-[0.02em] text-[#F3F0EA]"
              >
                {mineral.name}
              </h1>

              {/* Factual Overview */}
              <div className="mt-8 border-t border-[#F3F0EA]/10 pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#8C8578] uppercase">
                  FACTUAL OVERVIEW
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#E3DED5] sm:text-lg">
                  {mineral.overview}
                </p>
              </div>

              {/* Typical Industrial Applications (Clearly Qualified as General Context) */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
                    TYPICAL INDUSTRIAL APPLICATIONS
                  </h2>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#8C8578] uppercase">
                    GENERAL MINERAL CONTEXT
                  </span>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {mineral.typicalApplications.map((app) => (
                    <li
                      key={app}
                      className="flex items-start gap-3 border border-[#F3F0EA]/10 bg-[#0E1015] p-4 text-sm leading-relaxed text-[#D8D3C9]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A468]"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-[#8C8578]">
                  {mineral.applicationContextNote}
                </p>
              </div>

              {/* Available QTM Grades & Technical Specifications (Strict Non-Fabrication) */}
              <div className="mt-9 grid gap-4 border-t border-[#F3F0EA]/10 pt-8 sm:grid-cols-2">
                <div className="border border-[#F3F0EA]/12 bg-[#101216] p-6">
                  <h2 className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                    AVAILABLE QTM GRADES
                  </h2>
                  <p
                    data-testid="detail-grades-note"
                    className="mt-3 text-sm leading-relaxed text-[#E3DED5]"
                  >
                    {mineral.availableGradesNote}
                  </p>
                </div>

                <div className="border border-[#F3F0EA]/12 bg-[#101216] p-6">
                  <h2 className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                    TECHNICAL SPECIFICATIONS
                  </h2>
                  <p
                    data-testid="detail-specs-note"
                    className="mt-3 text-sm leading-relaxed text-[#E3DED5]"
                  >
                    {mineral.technicalSpecificationsNote}
                  </p>
                </div>
              </div>

              {/* Related Industries (Bidirectional Links to Step 05 /industries/[slug]) */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#8C8578] uppercase">
                    RELATED INDUSTRIES
                  </h2>
                  <Link
                    href="/industries"
                    className="font-mono text-[10px] tracking-[0.2em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
                  >
                    ALL 20 INDUSTRIES →
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {QTM_INDUSTRIES_CATALOG.filter((ind) =>
                    ind.mineralSlugs.includes(mineral.slug)
                  ).map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      data-testid={`mineral-to-industry-${ind.slug}`}
                      className="border border-[#F3F0EA]/15 bg-[#14161A] px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#F3F0EA]/90 uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                    >
                      {ind.name} →
                    </Link>
                  ))}
                </div>
              </div>

              {/* Functional Technical Enquiry Actions */}
              <div className="mt-10 border-t border-[#B08D57]/25 pt-8">
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#C9A468] uppercase">
                  TECHNICAL ENQUIRY · {mineral.name.toUpperCase()}
                </p>

                <div className="mt-5 flex flex-col gap-3.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openEnquiry("Request Specifications")}
                    data-testid="detail-request-specification"
                    className="flex-1 border border-[#C9A468] bg-[#B08D57] px-6 py-4 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
                  >
                    REQUEST SPECIFICATIONS →
                  </button>

                  <button
                    type="button"
                    onClick={() => openEnquiry("Request Sample")}
                    data-testid="detail-request-sample"
                    className="flex-1 border border-[#F3F0EA]/25 bg-[#14161A] px-6 py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                  >
                    REQUEST SAMPLE
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openEnquiry("Contact Technical Team")}
                  data-testid="detail-contact-technical"
                  className="mt-3.5 w-full border border-[#F3F0EA]/15 bg-[#0D0F13] px-6 py-3.5 font-mono text-[11px] tracking-[0.22em] text-[#D8D3C9] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                >
                  CONTACT TECHNICAL TEAM ABOUT {mineral.name.toUpperCase()} →
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Other Minerals Strip */}
      <section
        aria-label="Explore Other Minerals"
        className="border-t border-[#F3F0EA]/10 bg-[#0D0F13] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#F3F0EA]/10 pb-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#C9A468] uppercase">
                THE MINERAL GALLERY
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-light text-[#F3F0EA]">
                Explore Other Minerals
              </h2>
            </div>

            <Link
              href="/minerals"
              className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
            >
              ← ALL SIX MINERALS
            </Link>
          </div>

          <div className="mt-8 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-5">
            {otherMinerals.map((item) => (
              <Link
                key={item.slug}
                href={`/minerals/${item.slug}`}
                data-testid={`related-mineral-${item.slug}`}
                className="group flex flex-col justify-between bg-[#08090B] p-5 transition-colors hover:bg-[#11141A]"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-[#C9A468]">
                    {item.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl font-light text-[#F3F0EA] transition-colors group-hover:text-[#C9A468]">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.18em] text-[#8C8578] uppercase">
                    {item.category}
                  </p>
                </div>
                <span className="mt-4 inline-block font-mono text-[10px] tracking-[0.2em] text-[#B5AEA1] uppercase transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F3F0EA]">
                  EXPLORE →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomepageFooter mode="minerals" />

      <EnquiryDrawer
        open={enquiry.open}
        initialMineral={mineral.name}
        initialPurpose={enquiry.purpose}
        onClose={() => setEnquiry((prev) => ({ ...prev, open: false }))}
      />
    </motion.main>
  );
}
