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

        {/* Architectural Typographic Leadership Grid (Explicit Placeholders — Zero Fabricated Portraits/Bios) */}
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
              className="group flex flex-col justify-between bg-[#08090B] transition-colors duration-500 hover:bg-[#0E1015]"
            >
              {/* Dignified Typographic Portrait Placeholder Frame */}
              <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden border-b border-[#F3F0EA]/10 bg-[#101216] p-8">
                {/* Subtle Radial Warm Depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(176,141,87,0.09) 0%, rgba(16,18,22,0) 68%)",
                  }}
                />

                {/* Architectural Brass Corner Marks */}
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-5 h-3.5 w-3.5 border-l border-t border-[#B08D57]/55"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 h-3.5 w-3.5 border-r border-t border-[#B08D57]/55"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-5 h-3.5 w-3.5 border-b border-l border-[#B08D57]/55"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 right-5 h-3.5 w-3.5 border-b border-r border-[#B08D57]/55"
                />

                {/* Editorial Monogram Emblem */}
                <div className="relative z-10 flex h-24 w-24 items-center justify-center border border-[#F3F0EA]/15 bg-[#08090B]/70 transition-colors duration-500 group-hover:border-[#C9A468]/65">
                  <span className="font-editorial text-3xl font-light tracking-[0.14em] text-[#C9A468]">
                    {leader.initials}
                  </span>
                </div>

                {/* Clearly Identified Portrait Placeholder Notice */}
                <div className="relative z-10 mt-7 text-center">
                  <p className="font-mono text-[10px] tracking-[0.26em] text-[#8C8578] uppercase">
                    PORTRAIT PLACEHOLDER
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-[#8C8578]/70 uppercase">
                    OFFICIAL PHOTOGRAPH PENDING
                  </p>
                </div>
              </div>

              {/* Verified Name & Role Block */}
              <div className="p-7 sm:p-9">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.26em] text-[#C9A468] uppercase">
                    {leader.role}
                  </span>
                  <span className="font-mono text-xs tracking-[0.22em] text-[#8C8578]">
                    {leader.index}
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-3xl font-light tracking-[0.02em] text-[#F3F0EA]">
                  {leader.name}
                </h3>

                <p className="mt-4 border-t border-[#F3F0EA]/10 pt-4 font-mono text-[10px] tracking-[0.18em] text-[#8C8578] uppercase">
                  VERIFIED EXECUTIVE BIOGRAPHY PENDING APPROVAL
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
