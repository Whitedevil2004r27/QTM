"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QTM_CONTACT } from "@/data/qtm";

interface TechnicalSupportSectionProps {
  onRequestSpecifications: () => void;
  onRequestSample: () => void;
  onContactTeam: () => void;
}

export function TechnicalSupportSection({
  onRequestSpecifications,
  onRequestSample,
  onContactTeam,
}: TechnicalSupportSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="technical-support"
      aria-label="Technical Support"
      className="relative overflow-hidden border-t border-[#B08D57]/25 bg-[#08090B] py-24 sm:py-36"
    >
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
            04 · TECHNICAL SUPPORT
          </p>

          <h2 className="mt-5 font-editorial text-[clamp(2.35rem,5vw,4.25rem)] font-light leading-[1.04] tracking-[0.02em] text-[#F3F0EA]">
            THE RIGHT MINERAL STARTS WITH THE RIGHT UNDERSTANDING.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#B5AEA1] sm:text-lg">
            Our team can help you explore suitable mineral solutions for your industrial requirements.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={onRequestSpecifications}
              data-testid="support-request-specifications"
              className="w-full border border-[#C9A468] bg-[#B08D57] px-8 py-4 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.3)] sm:w-auto"
            >
              REQUEST SPECIFICATIONS →
            </button>

            <button
              type="button"
              onClick={onRequestSample}
              data-testid="support-request-sample"
              className="w-full border border-[#F3F0EA]/25 bg-[#14161A]/80 px-8 py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:text-[#C9A468] sm:w-auto"
            >
              REQUEST SAMPLE
            </button>

            <button
              type="button"
              onClick={onContactTeam}
              data-testid="support-contact-team"
              className="w-full border border-[#F3F0EA]/25 bg-[#0D0F13] px-8 py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#D8D3C9] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:text-[#C9A468] sm:w-auto"
            >
              CONTACT TECHNICAL TEAM
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#F3F0EA]/10 pt-7 font-mono text-xs">
            <a
              href={`mailto:${QTM_CONTACT.email}`}
              className="text-[#F3F0EA] underline decoration-[#B08D57]/60 underline-offset-4 transition-colors hover:text-[#C9A468]"
            >
              {QTM_CONTACT.email}
            </a>
            <a
              href={QTM_CONTACT.phoneHref}
              className="text-[#B5AEA1] underline decoration-[#B08D57]/40 underline-offset-4 transition-colors hover:text-[#C9A468]"
            >
              {QTM_CONTACT.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
