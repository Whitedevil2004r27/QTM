"use client";

import React from "react";
import { motion } from "framer-motion";
import { QTM_CONTACT } from "@/data/qtm";

interface EnquirySectionProps {
  onOpenEnquiry: () => void;
}

export function EnquirySection({ onOpenEnquiry }: EnquirySectionProps) {
  return (
    <section
      id="contact"
      aria-label="Request an Enquiry and Corporate Contact"
      className="relative overflow-hidden border-t border-[#B08D57]/25 bg-[#08090B] py-24 sm:py-36"
    >
      {/* Subtle architectural warm brass floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(176,141,87,0.22) 0%, rgba(8,9,11,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left: Monumental Enquiry Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              05 · PARTNER WITH QTM
            </p>
            <h2 className="mt-5 font-editorial text-[clamp(2.4rem,5.2vw,4.35rem)] font-light leading-[1.03] tracking-[0.02em] text-[#F3F0EA]">
              LET&apos;S BUILD SOMETHING TOGETHER.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B5AEA1] sm:text-lg">
              Connect with our team to discuss your industrial mineral requirements.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenEnquiry}
                data-testid="final-request-enquiry"
                className="group relative overflow-hidden border border-[#C9A468] bg-[#B08D57] px-8 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.28)]"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <span>REQUEST AN ENQUIRY</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </button>

              <a
                href={`mailto:${QTM_CONTACT.email}?subject=${encodeURIComponent(
                  "Industrial Mineral Enquiry — Quantum Terra Minerals"
                )}`}
                data-testid="final-contact-team"
                className="border border-[#F3F0EA]/25 bg-[#14161A]/80 px-8 py-4 text-center font-sans text-xs font-medium tracking-[0.24em] text-[#F3F0EA] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:text-[#C9A468]"
              >
                CONTACT OUR TEAM
              </a>
            </div>
          </motion.div>

          {/* Right: Verified QTM Corporate Office Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#F3F0EA]/12 bg-[#14161A]/60 p-7 sm:p-9">
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#C9A468] uppercase">
                {QTM_CONTACT.officeTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D3C9]">
                {QTM_CONTACT.address}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#F3F0EA]/10 pt-5">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${QTM_CONTACT.email}`}
                    className="mt-1 inline-block font-mono text-sm text-[#F3F0EA] transition-colors hover:text-[#C9A468]"
                  >
                    {QTM_CONTACT.email}
                  </a>
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                    TELEPHONE
                  </span>
                  <a
                    href={QTM_CONTACT.phoneHref}
                    className="mt-1 inline-block font-mono text-sm text-[#F3F0EA] transition-colors hover:text-[#C9A468]"
                  >
                    {QTM_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
