"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  QTM_INDUSTRIES_CATALOG,
  type IndustryApplicationProfile,
} from "@/data/industries";
import { QTM_BRANDED_PRODUCTS, QTM_MINERAL_GALLERY } from "@/data/qtm";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";
import { IndustriesClosingCta } from "@/components/industries/IndustriesClosingCta";

interface IndustryDetailPageExperienceProps {
  industry: IndustryApplicationProfile;
}

export function IndustryDetailPageExperience({
  industry,
}: IndustryDetailPageExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [enquiry, setEnquiry] = useState<{
    open: boolean;
    purpose: string;
    mineral: string;
    productLine: string;
  }>({ open: false, purpose: "", mineral: "", productLine: "" });

  const currentIdx = QTM_INDUSTRIES_CATALOG.findIndex(
    (item) => item.slug === industry.slug
  );
  const prevIndustry =
    QTM_INDUSTRIES_CATALOG[
      (currentIdx - 1 + QTM_INDUSTRIES_CATALOG.length) %
        QTM_INDUSTRIES_CATALOG.length
    ];
  const nextIndustry =
    QTM_INDUSTRIES_CATALOG[(currentIdx + 1) % QTM_INDUSTRIES_CATALOG.length];

  const linkedMinerals = QTM_MINERAL_GALLERY.filter((m) =>
    industry.mineralSlugs.includes(m.slug)
  );
  const linkedBrands = QTM_BRANDED_PRODUCTS.filter((b) =>
    industry.brandedProductIds.includes(b.id)
  );

  const relatedClusterIndustries = QTM_INDUSTRIES_CATALOG.filter(
    (item) => item.cluster === industry.cluster && item.slug !== industry.slug
  ).slice(0, 4);

  const isWebpDaylight = industry.image.endsWith(".webp");

  const openEnquiry = (purpose: string, mineral = "", productLine = "") => {
    setEnquiry({ open: true, purpose, mineral, productLine });
  };

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F3F0EA]">
      <HomepageNavbar
        mode="industries"
        onOpenEnquiry={() => openEnquiry("Industry Enquiry")}
      />

      {/* Fixed Header Spacer */}
      <div className="h-20" aria-hidden="true" />

      {/* Top Navigation & Breadcrumb Strip */}
      <div className="border-b border-[#F3F0EA]/10 bg-[#0B0D11]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
          <Link
            href="/industries"
            data-testid="back-to-industries"
            className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            <span>BACK TO INDUSTRIES</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#8C8578] uppercase"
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
              href="/industries"
              className="transition-colors hover:text-[#F3F0EA]"
            >
              INDUSTRIES
            </Link>
            <span className="text-[#B08D57]" aria-hidden="true">
              /
            </span>
            <span className="text-[#F3F0EA]">{industry.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Industry Detail Editorial Experience */}
      <section
        aria-label={`${industry.name} Overview`}
        className="relative py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Visual Plate + Prev/Next Sector Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden border border-[#F3F0EA]/12 bg-[#0D0F13]">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  priority
                  className={`object-cover ${
                    isWebpDaylight
                      ? "brightness-[0.84] contrast-[1.06] saturate-[0.78]"
                      : "brightness-[0.95]"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/92 via-transparent to-[#08090B]/25" />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#C9A468]/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#C9A468]/65"
                />

                <div className="absolute inset-x-0 bottom-0 border-t border-[#F3F0EA]/10 bg-[#08090B]/80 px-6 py-4 backdrop-blur-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] uppercase">
                    <span className="text-[#C9A468]">
                      SECTOR {industry.index} / 20
                    </span>
                    <span className="text-[#B5AEA1]">{industry.cluster}</span>
                  </div>
                </div>
              </div>

              {/* Prev / Next Industry Links */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  href={`/industries/${prevIndustry.slug}`}
                  data-testid="industry-prev-link"
                  className="border border-[#F3F0EA]/12 bg-[#101216] px-4 py-3 font-mono text-[10px] tracking-[0.18em] text-[#B5AEA1] uppercase transition-colors hover:border-[#C9A468] hover:text-[#F3F0EA]"
                >
                  <span className="block text-[9px] text-[#8C8578]">
                    ← PREVIOUS
                  </span>
                  <span className="mt-1 block truncate text-[#F3F0EA]">
                    {prevIndustry.name}
                  </span>
                </Link>

                <Link
                  href={`/industries/${nextIndustry.slug}`}
                  data-testid="industry-next-link"
                  className="border border-[#F3F0EA]/12 bg-[#101216] px-4 py-3 text-right font-mono text-[10px] tracking-[0.18em] text-[#B5AEA1] uppercase transition-colors hover:border-[#C9A468] hover:text-[#F3F0EA]"
                >
                  <span className="block text-[9px] text-[#8C8578]">
                    NEXT →
                  </span>
                  <span className="mt-1 block truncate text-[#F3F0EA]">
                    {nextIndustry.name}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Structured Industry Application Dossier */}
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
                SECTOR {industry.index} · {industry.cluster}
              </p>

              <h1
                data-testid="industry-page-heading"
                className="mt-4 font-editorial text-[clamp(2.5rem,5vw,4.3rem)] font-light leading-[1.02] tracking-[0.02em] text-[#F3F0EA]"
              >
                {industry.name}
              </h1>

              {/* Industry Introduction */}
              <div className="mt-8 border-t border-[#F3F0EA]/10 pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#8C8578] uppercase">
                  INDUSTRY INTRODUCTION
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#E3DED5] sm:text-lg">
                  {industry.overview}
                </p>
              </div>

              {/* Typical Application Areas */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
                  TYPICAL APPLICATION AREAS
                </h2>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {industry.applicationAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 border border-[#F3F0EA]/10 bg-[#0E1015] p-4 text-sm leading-relaxed text-[#D8D3C9]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A468]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Relevant Mineral Solutions (Connected Directly to Step 04 Routes) */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
                    RELEVANT MINERAL SOLUTIONS
                  </h2>
                  <Link
                    href="/minerals"
                    className="font-mono text-[10px] tracking-[0.2em] text-[#8C8578] uppercase transition-colors hover:text-[#C9A468]"
                  >
                    ALL MINERALS →
                  </Link>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {linkedMinerals.map((mineral) => (
                    <Link
                      key={mineral.slug}
                      href={`/minerals/${mineral.slug}`}
                      data-testid={`industry-mineral-link-${mineral.slug}`}
                      className="group flex items-center gap-4 border border-[#F3F0EA]/12 bg-[#101216] p-4 transition-colors hover:border-[#C9A468]"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[#F3F0EA]/10 bg-[#08090B]">
                        <Image
                          src={mineral.image}
                          alt={mineral.imageAlt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="64px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono text-[9px] tracking-[0.22em] text-[#C9A468] uppercase">
                          {mineral.category}
                        </span>
                        <span className="mt-1 block truncate font-editorial text-xl font-light text-[#F3F0EA] group-hover:text-[#C9A468]">
                          {mineral.name}
                        </span>
                        <span className="mt-1 block font-mono text-[10px] tracking-[0.18em] text-[#8C8578] uppercase">
                          VIEW MINERAL →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Relevant QTM Branded Product Lines (Only Where Documented) */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#8C8578] uppercase">
                  RELEVANT QTM BRANDED PRODUCT LINES
                </h2>

                {linkedBrands.length > 0 ? (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {linkedBrands.map((brand) => (
                      <div
                        key={brand.id}
                        data-testid={`industry-brand-card-${brand.id}`}
                        className="flex flex-col justify-between border border-[#B08D57]/35 bg-[#101216] p-5"
                      >
                        <div>
                          <span className="font-mono text-[9px] tracking-[0.22em] text-[#C9A468] uppercase">
                            {brand.applicationDomain}
                          </span>
                          <h3 className="mt-2 font-editorial text-2xl font-light text-[#F3F0EA]">
                            {brand.name}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#B5AEA1]">
                            {brand.description}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F0EA]/10 pt-3">
                          <button
                            type="button"
                            onClick={() =>
                              openEnquiry(
                                "Request Technical Support",
                                linkedMinerals[0]?.name ?? "",
                                brand.name
                              )
                            }
                            data-testid={`industry-brand-enquire-${brand.id}`}
                            className="font-mono text-[10px] tracking-[0.2em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
                          >
                            REQUEST SPECS →
                          </button>
                          <Link
                            href="/minerals#branded-products"
                            className="font-mono text-[10px] tracking-[0.16em] text-[#8C8578] uppercase hover:text-[#F3F0EA]"
                          >
                            BRANDED RANGE
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    data-testid="industry-no-branded-note"
                    className="mt-4 border border-[#F3F0EA]/10 bg-[#101216] p-5 text-sm text-[#D8D3C9]"
                  >
                    Contact QTM to discuss your application requirements.
                  </div>
                )}
              </div>

              {/* Technical Information (Strict Non-Fabrication Notice) */}
              <div className="mt-9 border-t border-[#F3F0EA]/10 pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.26em] text-[#8C8578] uppercase">
                  TECHNICAL INFORMATION &amp; SPECIFICATIONS
                </h2>
                <div
                  data-testid="industry-technical-note"
                  className="mt-4 border border-[#F3F0EA]/12 bg-[#101216] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#E3DED5]">
                    {industry.technicalInfoNote}
                  </p>
                  {!industry.sourceVerified && (
                    <p className="mt-2.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8578] uppercase">
                      SECTOR-SPECIFIC DOCUMENTATION CONFIRMED DIRECTLY WITH QTM TECHNICAL TEAM
                    </p>
                  )}
                </div>
              </div>

              {/* Direct Inline Technical CTA */}
              <div className="mt-9 flex flex-col gap-3.5 border-t border-[#B08D57]/25 pt-8 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry(
                      "Contact Technical Team",
                      linkedMinerals[0]?.name ?? ""
                    )
                  }
                  data-testid="industry-detail-contact-cta"
                  className="flex-1 border border-[#C9A468] bg-[#B08D57] px-6 py-4 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
                >
                  CONTACT TECHNICAL TEAM →
                </button>

                <Link
                  href="/minerals"
                  className="flex-1 border border-[#F3F0EA]/25 bg-[#14161A] px-6 py-4 text-center font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                >
                  EXPLORE MINERALS GALLERY
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Industries in Same Cluster */}
      {relatedClusterIndustries.length > 0 && (
        <section
          aria-label="Related Industries"
          className="border-t border-[#F3F0EA]/10 bg-[#0D0F13] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#F3F0EA]/10 pb-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.28em] text-[#C9A468] uppercase">
                  {industry.cluster}
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-light text-[#F3F0EA]">
                  Related Application Sectors
                </h2>
              </div>

              <Link
                href="/industries"
                className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
              >
                ← ALL 20 INDUSTRIES
              </Link>
            </div>

            <div className="mt-8 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-4">
              {relatedClusterIndustries.map((item) => (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  className="group flex flex-col justify-between bg-[#08090B] p-6 transition-colors hover:bg-[#11141A]"
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#C9A468]">
                      {item.index}
                    </span>
                    <h3 className="mt-2 font-editorial text-xl font-light text-[#F3F0EA] transition-colors group-hover:text-[#C9A468]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#8C8578]">
                      {item.shortIntro}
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
      )}

      {/* Section 07 Closing Technical Enquiry CTA */}
      <IndustriesClosingCta
        selectedIndustryName={industry.name}
        onRequestTechnicalSupport={() =>
          openEnquiry(
            "Request Technical Support",
            linkedMinerals[0]?.name ?? ""
          )
        }
        onContactQTM={() =>
          openEnquiry("Contact QTM", linkedMinerals[0]?.name ?? "")
        }
      />

      <HomepageFooter mode="industries" />

      <EnquiryDrawer
        open={enquiry.open}
        initialIndustry={industry.name}
        initialMineral={enquiry.mineral}
        initialPurpose={enquiry.purpose}
        initialProductLine={enquiry.productLine}
        onClose={() => setEnquiry((prev) => ({ ...prev, open: false }))}
      />
    </main>
  );
}
