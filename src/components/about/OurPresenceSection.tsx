"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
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

        {/* Cartographic Kutch Orientation Strip (No Fabricated Facility Imagery) */}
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
            <span className="text-[#8C8578]">VERIFIED OPERATIONS FOOTPRINT</span>
          </div>

          <div className="relative mt-6 overflow-hidden border border-[#F3F0EA]/10 bg-[#08090B]">
            <svg
              viewBox="0 0 960 280"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic orientation of Quantum Terra Minerals locations in Bhuj and Mamuara Village, Kutch, Gujarat"
            >
              {/* Subtle Architectural Lat/Long Grid */}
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

              {/* Subtle Topographic Geological Contour Arcs */}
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

              {/* Connecting Corridor Line between Bhuj Office and Mamuara Processing Plant */}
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

        {/* Two Verified Location Cards with Explicit Authentic-Photo Placeholders */}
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
              className="flex flex-col justify-between bg-[#08090B] p-8 sm:p-10"
            >
              <div>
                {/* Authentic Facility / Office Photograph Placeholder */}
                <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center border border-[#F3F0EA]/10 bg-[#101216] p-6 text-center">
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 h-3 w-3 border-l border-t border-[#B08D57]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 h-3 w-3 border-r border-t border-[#B08D57]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#B08D57]/50"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#B08D57]/50"
                  />

                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#C9A468] uppercase">
                    {loc.regionLabel}
                  </span>
                  <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[#8C8578] uppercase">
                    {loc.placeholderLabel}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8C8578]/70 uppercase">
                    RESERVED FOR AUTHENTIC QTM PHOTOGRAPHY
                  </p>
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

                  <address className="mt-4 space-y-1 not-italic text-sm leading-relaxed text-[#D8D3C9]">
                    {loc.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/10 pt-5">
                {loc.email && loc.phoneDisplay && loc.phoneHref ? (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
                    <a
                      href={`mailto:${loc.email}`}
                      className="text-[#F3F0EA] transition-colors hover:text-[#C9A468]"
                    >
                      {loc.email}
                    </a>
                    <a
                      href={loc.phoneHref}
                      className="text-[#B5AEA1] transition-colors hover:text-[#C9A468]"
                    >
                      {loc.phoneDisplay}
                    </a>
                  </div>
                ) : (
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#8C8578] uppercase">
                    KUTCH MINERAL PROCESSING OPERATIONS
                  </span>
                )}

                <a
                  href={loc.mapQuery}
                  target="_blank"
                  rel="noopener noreferrer"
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
