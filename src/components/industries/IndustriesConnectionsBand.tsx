"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { QTM_BRANDED_PRODUCTS, QTM_MINERAL_GALLERY } from "@/data/qtm";
import { QTM_INDUSTRIES_CATALOG } from "@/data/industries";

export function IndustriesConnectionsBand() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Section 05: Documented Mineral Connections */}
      <section
        id="mineral-connections"
        aria-label="Mineral Connections"
        className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-8 lg:flex-row lg:items-end"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
                02 · MINERAL CONNECTIONS
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
                FROM MINERAL SOURCE TO APPLICATION.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
              Each mineral category connects only to industries supported by verified application documentation. Select a mineral to open its dedicated Step 04 specimen page.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-3">
            {QTM_MINERAL_GALLERY.map((mineral) => {
              const linkedIndustries = QTM_INDUSTRIES_CATALOG.filter((ind) =>
                ind.mineralSlugs.includes(mineral.slug)
              );
              const previewIndustries = linkedIndustries.slice(0, 4);
              const extraCount = linkedIndustries.length - previewIndustries.length;

              return (
                <div
                  key={mineral.slug}
                  data-testid={`mineral-connection-${mineral.slug}`}
                  className="flex flex-col justify-between bg-[#08090B] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.22em] uppercase">
                      <span className="text-[#C9A468]">{mineral.index}</span>
                      <span className="text-[#8C8578]">
                        {linkedIndustries.length}{" "}
                        {linkedIndustries.length === 1 ? "SECTOR" : "SECTORS"}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-light text-[#F3F0EA]">
                      <Link
                        href={`/minerals/${mineral.slug}`}
                        className="transition-colors hover:text-[#C9A468]"
                      >
                        {mineral.name}
                      </Link>
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {previewIndustries.map((ind) => (
                        <Link
                          key={ind.slug}
                          href={`/industries/${ind.slug}`}
                          className="border border-[#F3F0EA]/12 bg-[#14161A] px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#D8D3C9] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                        >
                          {ind.name.replace(/ Industry$/, "")}
                        </Link>
                      ))}
                      {extraCount > 0 && (
                        <span className="border border-[#F3F0EA]/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#8C8578] uppercase">
                          +{extraCount} MORE
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#F3F0EA]/10 pt-4">
                    <Link
                      href={`/minerals/${mineral.slug}`}
                      data-testid={`connection-open-mineral-${mineral.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
                    >
                      <span>VIEW MINERAL PAGE</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 06: Documented Branded Product Connections */}
      <section
        id="branded-connections"
        aria-label="Branded Product Connections"
        className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-8 lg:flex-row lg:items-end"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
                03 · BRANDED PRODUCT CONNECTIONS
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
                VERIFIED QTM PRODUCT LINES.
              </h2>
            </div>

            <Link
              href="/minerals#branded-products"
              data-testid="industries-view-branded-range"
              className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
            >
              VIEW FULL BRANDED RANGE →
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-3">
            {QTM_BRANDED_PRODUCTS.map((brand) => {
              const linkedIndustries = QTM_INDUSTRIES_CATALOG.filter((ind) =>
                ind.brandedProductIds.includes(brand.id)
              );

              return (
                <div
                  key={brand.id}
                  data-testid={`branded-connection-${brand.id}`}
                  className="flex flex-col justify-between bg-[#08090B] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A468] uppercase">
                        {brand.applicationDomain}
                      </span>
                      <span className="font-mono text-xs text-[#8C8578]">
                        {brand.index}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-2xl font-light text-[#F3F0EA] sm:text-3xl">
                      {brand.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
                      {brand.description}
                    </p>

                    <div className="mt-5">
                      <span className="block font-mono text-[9px] tracking-[0.22em] text-[#8C8578] uppercase">
                        DOCUMENTED INDUSTRIES
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {linkedIndustries.map((ind) => (
                          <Link
                            key={ind.slug}
                            href={`/industries/${ind.slug}`}
                            data-testid={`brand-${brand.id}-to-${ind.slug}`}
                            className="border border-[#B08D57]/40 bg-[#14161A] px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
                          >
                            {ind.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-[#F3F0EA]/10 pt-4 font-mono text-[10px] text-[#8C8578]">
                    Contact QTM to discuss your application requirements.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
