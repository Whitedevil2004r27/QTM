"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { QTM_LOCATIONS } from "@/data/qtm";

export function OurPresenceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="our-presence"
      aria-label="Our Presence"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-24 sm:py-36"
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
              05 · OUR PRESENCE
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.5rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              ROOTED IN KUTCH, GUJARAT.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Anchored by corporate leadership in Bhuj and mineral processing operations in Mamuara Village, Kutch District, Gujarat.
          </p>
        </motion.div>

        {/* Cartographic Kutch Orientation Strip (Geographic Schematic — Not Facility Imagery) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 border border-[#F3F0EA]/12 bg-[#0D0F13] p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F0EA]/10 pb-4 font-mono text-[11px] tracking-[0.24em] uppercase">
            <span className="text-[#C9A468]">
              GEOGRAPHIC ORIENTATION · KUTCH DISTRICT, GUJARAT, INDIA
            </span>
            <span className="text-[#8C8578]">SCHEMATIC FOOTPRINT</span>
          </div>

          <div className="relative mt-6 overflow-hidden border border-[#F3F0EA]/10 bg-[#08090B]">
            <svg
              viewBox="0 0 960 280"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic orientation of Quantum Terra Minerals locations in Bhuj and Mamuara Village, Kutch, Gujarat"
            >
              {[120, 240, 360, 480, 600, 720, 840].map((x) => (
                <line
                  key={`v-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={280}
                  stroke="#F3F0EA"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              ))}
              {[70, 140, 210].map((y) => (
                <line
                  key={`h-${y}`}
                  x1={0}
                  y1={y}
                  x2={960}
                  y2={y}
                  stroke="#F3F0EA"
                  strokeOpacity="0.06"
                  strokeWidth="1"
                />
              ))}

              <path
                d="M 40 230 Q 260 170 460 185 T 920 120"
                fill="none"
                stroke="#8C8578"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <path
                d="M 20 190 Q 280 120 490 140 T 940 80"
                fill="none"
                stroke="#B08D57"
                strokeOpacity="0.24"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <path
                d="M 90 265 Q 340 205 560 220 T 940 165"
                fill="none"
                stroke="#8C8578"
                strokeOpacity="0.14"
                strokeWidth="1"
              />

              <line
                x1="310"
                y1="155"
                x2="650"
                y2="142"
                stroke="#C9A468"
                strokeOpacity="0.65"
                strokeWidth="1.25"
                strokeDasharray="5 5"
              />

              {/* Marker 01: Corporate Office — Madhapar, Bhuj */}
              <g transform="translate(310, 155)">
                <circle r="22" fill="#B08D57" fillOpacity="0.1" />
                <circle r="11" fill="none" stroke="#C9A468" strokeOpacity="0.6" strokeWidth="1" />
                <circle r="4.5" fill="#C9A468" />
                <text
                  x="0"
                  y="-48"
                  textAnchor="middle"
                  fill="#C9A468"
                  fontSize="10"
                  letterSpacing="2.4"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  01 · CORPORATE OFFICE
                </text>
                <text
                  x="0"
                  y="-29"
                  textAnchor="middle"
                  fill="#F3F0EA"
                  fontSize="13"
                  fontFamily="Montserrat, sans-serif"
                >
                  Madhapar, Bhuj · Gujarat
                </text>
              </g>

              {/* Marker 02: Processing Plant — Mamuara Village */}
              <g transform="translate(650, 142)">
                <circle r="22" fill="#B08D57" fillOpacity="0.1" />
                <circle r="11" fill="none" stroke="#C9A468" strokeOpacity="0.6" strokeWidth="1" />
                <circle r="4.5" fill="#C9A468" />
                <text
                  x="0"
                  y="-48"
                  textAnchor="middle"
                  fill="#C9A468"
                  fontSize="10"
                  letterSpacing="2.4"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  02 · PROCESSING PLANT
                </text>
                <text
                  x="0"
                  y="-29"
                  textAnchor="middle"
                  fill="#F3F0EA"
                  fontSize="13"
                  fontFamily="Montserrat, sans-serif"
                >
                  Mamuara Village, Kutch · Gujarat
                </text>
              </g>
            </svg>
          </div>
        </motion.div>

        {/* Two Verified Location Cards with Tasteful Illustrative Geological Context + Explicit Disclaimers */}
        <div className="mt-8 grid gap-px bg-[#F3F0EA]/10 lg:grid-cols-2">
          {QTM_LOCATIONS.map((loc, idx) => (
            <motion.article
              key={loc.id}
              data-testid={`location-card-${loc.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between bg-[#08090B] p-7 sm:p-10"
            >
              <div>
                {/* Tasteful Geological / Mineral Context Visual (Explicitly Distinguished from Actual Facility Photos) */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#F3F0EA]/12 bg-[#0D0F13]">
                  <Image
                    src={loc.contextImage}
                    alt={loc.contextImageAlt}
                    fill
                    className={`object-cover opacity-50 transition-transform duration-700 ease-out ${
                      prefersReduced ? "" : "group-hover:scale-[1.03]"
                    }`}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />

                  {/* Deep Atmospheric Vignette for High-Contrast Editorial Labels */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/45 to-[#08090B]/60" />

                  {/* Brass Corner Registration Marks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-[#C9A468]/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[#C9A468]/65"
                  />

                  {/* Top Illustrative Context Tag */}
                  <div className="absolute left-5 top-5 right-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="border border-[#C9A468]/40 bg-[#08090B]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#C9A468] uppercase backdrop-blur-sm">
                      {loc.contextBadge}
                    </span>
                  </div>

                  {/* Bottom Explicit Non-Facility Disclaimer Strip */}
                  <div className="absolute inset-x-0 bottom-0 border-t border-[#F3F0EA]/12 bg-[#08090B]/82 px-5 py-3.5 backdrop-blur-sm">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3F0EA]/90 uppercase">
                        {loc.regionLabel}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#B5AEA1] uppercase">
                        {loc.placeholderLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Verified Location Details */}
                <div className="mt-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
                      {loc.type}
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-[#8C8578]">
                      {loc.index}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-3xl font-light text-[#F3F0EA]">
                    {loc.title}
                  </h3>

                  {/* Properly Spaced Line-Broken Address */}
                  <address
                    data-testid={`location-address-${loc.id}`}
                    className="mt-5 space-y-1.5 not-italic text-[15px] leading-relaxed text-[#E3DED5]"
                  >
                    {loc.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  {/* Separate, Clearly Labeled Clickable Email & Telephone Block */}
                  {loc.email && loc.phoneDisplay && loc.phoneHref && (
                    <div className="mt-7 grid gap-5 border-t border-[#F3F0EA]/10 pt-6 sm:grid-cols-2">
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                          EMAIL
                        </span>
                        <a
                          href={`mailto:${loc.email}`}
                          data-testid="presence-email-link"
                          className="mt-1.5 inline-block break-all py-1 font-mono text-sm text-[#F3F0EA] underline decoration-[#B08D57]/60 underline-offset-4 transition-colors hover:text-[#C9A468] hover:decoration-[#C9A468]"
                        >
                          {loc.email}
                        </a>
                      </div>

                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                          TELEPHONE
                        </span>
                        <a
                          href={loc.phoneHref}
                          data-testid="presence-phone-link"
                          className="mt-1.5 inline-block py-1 font-mono text-sm text-[#F3F0EA] underline decoration-[#B08D57]/60 underline-offset-4 transition-colors hover:text-[#C9A468] hover:decoration-[#C9A468]"
                        >
                          {loc.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Strip */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/10 pt-5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#8C8578] uppercase">
                  {loc.id === "corporate-office"
                    ? "VERIFIED CORPORATE ADDRESS · GUJARAT"
                    : "MINERAL PROCESSING LOCATION · GUJARAT"}
                </span>

                <a
                  href={loc.mapQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`location-map-${loc.id}`}
                  className="font-mono text-[11px] tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:text-[#F3F0EA]"
                >
                  VIEW REGION ON MAP ↗
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
