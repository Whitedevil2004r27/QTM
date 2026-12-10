"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QTM_VALUES } from "@/data/qtm";

function ValueIcon({ id }: { id: string }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true,
  };

  switch (id) {
    case "safety":
      return (
        <svg {...props}>
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.6" />
        </svg>
      );
    case "integrity":
      return (
        <svg {...props}>
          <path d="M12 3v18" />
          <path d="M5 7h14" />
          <path d="M6 7l-2.5 5h5L6 7z" />
          <path d="M18 7l-2.5 5h5L18 7z" />
          <path d="M8 21h8" />
        </svg>
      );
    case "quality-excellence":
      return (
        <svg {...props}>
          <polygon points="12 3 19 8.5 16.5 19.5 7.5 19.5 5 8.5 12 3" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      );
    case "sustainability":
      return (
        <svg {...props}>
          <path d="M19 5c-7 0-12 4.5-12 11 0 1 .2 2 .5 3" />
          <path d="M19 5c0 7-4.5 12-11.5 12" />
          <path d="M7.5 19L15 11.5" />
        </svg>
      );
    case "innovation":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </svg>
      );
    case "customer-focus":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );
    case "accountability":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" />
          <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
        </svg>
      );
    case "teamwork":
    default:
      return (
        <svg {...props}>
          <circle cx="8.5" cy="9" r="2.5" />
          <circle cx="15.5" cy="9" r="2.5" />
          <path d="M4.5 19c0-2.5 2-4.2 4-4.2s4 1.7 4 4.2" />
          <path d="M12.5 19c0-2.5 1.8-4.2 3.5-4.2s3.5 1.7 3.5 4.2" />
        </svg>
      );
  }
}

export function OurValuesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="our-values"
      aria-label="Our Values"
      className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-24 sm:py-36"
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
              04 · OUR VALUES
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.2vw,3.5rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              THE PRINCIPLES BEHIND OUR PROGRESS.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Eight foundational principles guiding everyday decisions across extraction, processing, quality assurance, and industrial partnerships.
          </p>
        </motion.div>

        {/* Architectural 8-Value Hairline Grid (No Oversized Icon Cards) */}
        <div className="mt-12 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-4">
          {QTM_VALUES.map((val, idx) => (
            <motion.article
              key={val.id}
              data-testid={`value-item-${val.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.04 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between bg-[#08090B] p-7 transition-colors duration-500 hover:bg-[#0D0F14] sm:p-8"
            >
              {/* Subtle Hover Brass Top Line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#C9A468] transition-transform duration-500 group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#C9A468] transition-transform duration-300 group-hover:scale-105">
                    <ValueIcon id={val.id} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578]">
                    {val.index}
                  </span>
                </div>

                <h3 className="mt-7 font-editorial text-2xl font-light tracking-[0.02em] text-[#F3F0EA]">
                  {val.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                  {val.principle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
