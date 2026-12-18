"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  INDUSTRY_CLUSTERS,
  QTM_INDUSTRIES_CATALOG,
  type IndustryCluster,
} from "@/data/industries";
import { QTM_MINERAL_GALLERY } from "@/data/qtm";

const MINERAL_NAME_BY_SLUG = new Map(
  QTM_MINERAL_GALLERY.map((m) => [m.slug, m.name])
);

export function IndustryDiscoveryGallery() {
  const prefersReduced = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCluster, setActiveCluster] =
    useState<IndustryCluster>("All Industries");
  const [activeMineralSlug, setActiveMineralSlug] = useState<string>("all");

  const filteredIndustries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return QTM_INDUSTRIES_CATALOG.filter((item) => {
      if (activeCluster !== "All Industries" && item.cluster !== activeCluster) {
        return false;
      }
      if (
        activeMineralSlug !== "all" &&
        !item.mineralSlugs.includes(activeMineralSlug)
      ) {
        return false;
      }
      if (!q) return true;
      const mineralNames = item.mineralSlugs
        .map((s) => MINERAL_NAME_BY_SLUG.get(s) ?? "")
        .join(" ");
      const haystack = `${item.name} ${item.shortIntro} ${item.applicationAreas.join(
        " "
      )} ${mineralNames}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, activeCluster, activeMineralSlug]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    activeCluster !== "All Industries" ||
    activeMineralSlug !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCluster("All Industries");
    setActiveMineralSlug("all");
  };

  return (
    <section
      id="industry-discovery"
      aria-label="Industry Discovery and Visual Gallery"
      className="relative scroll-mt-24 border-t border-[#F3F0EA]/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Section 02: Discovery Header + Search & Multi-Axis Filters */}
        <div className="border-b border-[#F3F0EA]/10 pb-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
                01 · INDUSTRY DISCOVERY
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.4rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
                TWENTY APPLICATION SECTORS.
              </h2>
            </div>

            {/* Search Input */}
            <div className="w-full lg:max-w-md">
              <label
                htmlFor="industry-search"
                className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase"
              >
                SEARCH INDUSTRIES OR APPLICATIONS
              </label>
              <div className="relative mt-2">
                <input
                  id="industry-search"
                  type="text"
                  role="searchbox"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="industry-search-input"
                  placeholder="Search ceramic, foundry, water, bentonite..."
                  className="w-full scroll-mt-28 border border-[#F3F0EA]/18 bg-[#101216] px-4 py-3.5 pr-24 text-sm text-[#F3F0EA] placeholder:text-[#8C8578]/80 focus:border-[#C9A468] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    data-testid="industry-search-clear"
                    className="absolute right-2 top-1/2 z-10 -translate-y-1/2 scroll-mt-28 border border-[#C9A468]/40 bg-[#08090B] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#C9A468] uppercase transition-colors hover:border-[#C9A468] hover:text-[#F3F0EA]"
                  >
                    CLEAR ×
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Cluster Filter Bar */}
          <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter industries by application sector"
              className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap"
            >
              {INDUSTRY_CLUSTERS.map((cluster) => {
                const active = activeCluster === cluster;
                const count =
                  cluster === "All Industries"
                    ? QTM_INDUSTRIES_CATALOG.length
                    : QTM_INDUSTRIES_CATALOG.filter(
                        (item) => item.cluster === cluster
                      ).length;
                return (
                  <button
                    key={cluster}
                    type="button"
                    aria-pressed={active}
                    data-testid={`cluster-filter-${cluster
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")}`}
                    onClick={() => setActiveCluster(cluster)}
                    className={`shrink-0 border px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? "border-[#C9A468] bg-[#B08D57]/18 text-[#F3F0EA]"
                        : "border-[#F3F0EA]/14 bg-[#0D0F13] text-[#B5AEA1] hover:border-[#F3F0EA]/35 hover:text-[#F3F0EA]"
                    }`}
                  >
                    {cluster} <span className="text-[#C9A468]">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Mineral Connection Filter Select */}
            <div className="flex shrink-0 items-center gap-3">
              <label
                htmlFor="mineral-connection-filter"
                className="font-mono text-[10px] tracking-[0.2em] text-[#8C8578] uppercase"
              >
                MINERAL
              </label>
              <select
                id="mineral-connection-filter"
                value={activeMineralSlug}
                onChange={(e) => setActiveMineralSlug(e.target.value)}
                data-testid="industry-mineral-filter"
                className="border border-[#F3F0EA]/18 bg-[#101216] px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-[#F3F0EA] focus:border-[#C9A468] focus:outline-none"
              >
                <option value="all">All Minerals (20)</option>
                {QTM_MINERAL_GALLERY.map((mineral) => {
                  const count = QTM_INDUSTRIES_CATALOG.filter((ind) =>
                    ind.mineralSlugs.includes(mineral.slug)
                  ).length;
                  return (
                    <option key={mineral.slug} value={mineral.slug}>
                      {mineral.name} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* Live Results Count & Reset */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-[#8C8578] uppercase">
            <span data-testid="industry-results-count">
              SHOWING{" "}
              <strong className="font-medium text-[#F3F0EA]">
                {filteredIndustries.length}
              </strong>{" "}
              OF {QTM_INDUSTRIES_CATALOG.length} INDUSTRIES
            </span>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                data-testid="industry-reset-filters"
                className="scroll-mt-28 border border-[#C9A468]/50 bg-[#14161A] px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#C9A468] uppercase transition-colors hover:border-[#C9A468] hover:bg-[#B08D57] hover:text-[#08090B]"
              >
                RESET ALL FILTERS
              </button>
            )}
          </div>
        </div>

        {/* Section 03: Editorial Visual Gallery (Varied Asymmetric Cadence on Desktop) */}
        {filteredIndustries.length === 0 ? (
          <div
            data-testid="industry-empty-state"
            className="mt-12 border border-[#F3F0EA]/12 bg-[#0D0F13] p-12 text-center"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-[#C9A468] uppercase">
              NO MATCHING INDUSTRIES
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#B5AEA1]">
              No industry categories matched your current search or filter combination. Reset filters to view all 20 QTM industrial categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-[#C9A468] bg-[#B08D57] px-6 py-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
            >
              SHOW ALL 20 INDUSTRIES
            </button>
          </div>
        ) : (
          <div
            data-testid="industry-visual-gallery"
            className="mt-12 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-12"
          >
            {filteredIndustries.map((industry, idx) => {
              // Varied editorial magazine cadence on lg: every 5-item block alternates 2 wide (6+6) and 3 balanced (4+4+4)
              const blockPos = idx % 5;
              const isWideFeature =
                !hasActiveFilter && (blockPos === 0 || blockPos === 1);
              const colClass = isWideFeature ? "lg:col-span-6" : "lg:col-span-4";
              const isWebpDaylight = industry.image.endsWith(".webp");

              return (
                <motion.article
                  key={industry.slug}
                  data-testid={`industry-card-${industry.slug}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.03 }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 3) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative flex flex-col bg-[#08090B] transition-colors duration-500 hover:bg-[#0D0F14] ${colClass}`}
                >
                  {/* Hover Brass Top Hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[#C9A468] transition-transform duration-500 group-hover:scale-x-100"
                  />

                  {/* Industry-Specific Visual Frame */}
                  <Link
                    href={`/industries/${industry.slug}`}
                    aria-label={`Explore ${industry.name}`}
                    className={`relative block w-full overflow-hidden bg-[#0D0F13] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A468] ${
                      isWideFeature ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      loading={idx < 4 ? "eager" : "lazy"}
                      className={`object-cover transition-transform duration-700 ease-out ${
                        prefersReduced ? "" : "group-hover:scale-105"
                      } ${
                        isWebpDaylight
                          ? "brightness-[0.82] contrast-[1.06] saturate-[0.75]"
                          : "brightness-[0.94]"
                      }`}
                      sizes={
                        isWideFeature
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/20 to-[#08090B]/25" />

                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
                      <span className="border border-[#F3F0EA]/15 bg-[#08090B]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.24em] text-[#C9A468] backdrop-blur-sm">
                        {industry.index}
                      </span>
                      <span className="hidden border border-[#F3F0EA]/10 bg-[#08090B]/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#B5AEA1] uppercase backdrop-blur-sm sm:inline-block">
                        {industry.cluster}
                      </span>
                    </div>
                  </Link>

                  {/* Editorial Card Copy */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-editorial text-2xl font-light tracking-[0.01em] text-[#F3F0EA] sm:text-[1.75rem]">
                        <Link
                          href={`/industries/${industry.slug}`}
                          className="transition-colors hover:text-[#C9A468] focus:outline-none focus-visible:underline"
                        >
                          {industry.name}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                        {industry.shortIntro}
                      </p>

                      {/* Documented Mineral Badges */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {industry.mineralSlugs.map((mSlug) => (
                          <span
                            key={mSlug}
                            className="border border-[#F3F0EA]/12 bg-[#14161A]/85 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#D8D3C9] uppercase"
                          >
                            {MINERAL_NAME_BY_SLUG.get(mSlug) ?? mSlug}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#F3F0EA]/10 pt-4">
                      <Link
                        href={`/industries/${industry.slug}`}
                        data-testid={`explore-industry-${industry.slug}`}
                        className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.2em] text-[#C9A468] uppercase transition-colors group-hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A468]"
                      >
                        <span>EXPLORE INDUSTRY</span>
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
        )}
      </div>
    </section>
  );
}
