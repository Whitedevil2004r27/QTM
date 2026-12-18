"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QTM_LEADERSHIP } from "@/data/qtm";

export function LeadershipSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="leadership"
      aria-label="Leadership Team"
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
              03 · LEADERSHIP
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.5rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              GUIDED BY STEWARDSHIP &amp; CONTINUITY.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Leadership grounded in long-term mineral heritage and committed industrial direction across Quantum Terra Minerals™.
          </p>
        </motion.div>

        {/* Architectural Typographic Leadership Grid (Explicit Placeholders — Zero Fabricated Portraits or Bios) */}
        <div className="mt-12 grid gap-px bg-[#F3F0EA]/10 md:grid-cols-3">
          {QTM_LEADERSHIP.map((leader, idx) => (
            <motion.article
              key={leader.id}
              data-testid={`leader-card-${leader.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between bg-[#08090B] transition-colors duration-500 hover:bg-[#0D0F14]"
            >
              {/* Subtle Hover Brass Top Rule */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-left scale-x-0 bg-[#C9A468] transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Balanced Architectural Portrait Placeholder Frame */}
              <div className="relative flex aspect-[4/3.6] w-full flex-col items-center justify-between overflow-hidden border-b border-[#F3F0EA]/10 bg-[#101216] p-6 sm:p-7">
                {/* Subtle Warm Brass Atmospheric Depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-70"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 46%, rgba(176,141,87,0.11) 0%, rgba(16,18,22,0.15) 48%, rgba(8,9,11,0.55) 100%)",
                  }}
                />

                {/* Restrained Architectural Crosshair Hairlines */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#F3F0EA]/[0.04]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#F3F0EA]/[0.04]"
                />

                {/* Brass Corner Registration Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-[#C9A468]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r border-t border-[#C9A468]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 h-3.5 w-3.5 border-b border-l border-[#C9A468]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b border-r border-[#C9A468]/55"
                />

                {/* Top Plate Index */}
                <div className="relative z-10 flex w-full items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#8C8578] uppercase">
                  <span>QTM LEADERSHIP</span>
                  <span className="text-[#C9A468]">{leader.index}</span>
                </div>

                {/* Centered Framed Editorial Monogram */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#F3F0EA]/[0.07]">
                    <div className="flex h-24 w-24 items-center justify-center border border-[#C9A468]/35 bg-[#08090B]/80 transition-colors duration-500 group-hover:border-[#C9A468]/75">
                      <span className="font-editorial text-4xl font-light tracking-[0.12em] text-[#C9A468]">
                        {leader.initials}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Clearly Identified Official Portrait Placeholder Tag */}
                <div className="relative z-10 w-full text-center">
                  <span className="inline-block border border-[#F3F0EA]/12 bg-[#08090B]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.22em] text-[#B5AEA1] uppercase">
                    OFFICIAL PORTRAIT PENDING
                  </span>
                </div>
              </div>

              {/* Verified Name & Role Block */}
              <div className="p-7 sm:p-9">
                <p className="font-mono text-xs tracking-[0.28em] text-[#C9A468] uppercase">
                  {leader.role}
                </p>

                <h3 className="mt-3 font-editorial text-3xl font-light tracking-[0.02em] text-[#F3F0EA]">
                  {leader.name}
                </h3>

                <div
                  aria-hidden="true"
                  className="mt-5 h-px w-10 bg-[#B08D57]/60 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C9A468]"
                />

                <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-[#8C8578]">
                  Portrait placeholder · Approved executive profile pending
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
