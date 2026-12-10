"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

interface AboutClosingCtaProps {
  onOpenContact: () => void;
}

export function AboutClosingCta({ onOpenContact }: AboutClosingCtaProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Connect With Quantum Terra Minerals"
      className="relative overflow-hidden border-t border-[#B08D57]/25 bg-[#08090B] py-24 sm:py-36"
    >
      {/* Restrained Metallic Brass Atmospheric Floor Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(176,141,87,0.22) 0%, rgba(8,9,11,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.34em] text-[#C9A468] uppercase">
            06 · PARTNER WITH QTM
          </p>

          <h2 className="mt-5 font-editorial text-[clamp(2.5rem,5.4vw,4.5rem)] font-light leading-[1.03] tracking-[0.02em] text-[#F3F0EA]">
            LET&apos;S CREATE VALUE TOGETHER.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#B5AEA1] sm:text-lg">
            Discover how our mineral expertise can support your industrial requirements.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#minerals"
              data-testid="about-cta-explore-minerals"
              className="group relative w-full overflow-hidden border border-[#C9A468] bg-[#B08D57] px-9 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.3)] sm:w-auto"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>EXPLORE OUR MINERALS</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={onOpenContact}
              data-testid="about-cta-contact-qtm"
              className="w-full border border-[#F3F0EA]/25 bg-[#14161A]/80 px-9 py-4 font-sans text-xs font-medium tracking-[0.24em] text-[#F3F0EA] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:text-[#C9A468] sm:w-auto"
            >
              CONTACT QTM
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
