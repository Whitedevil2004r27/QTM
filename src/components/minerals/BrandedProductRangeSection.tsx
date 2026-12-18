"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QTM_BRANDED_PRODUCTS } from "@/data/qtm";

interface BrandedProductRangeSectionProps {
  onRequestProductSpecs: (productName: string) => void;
}

export function BrandedProductRangeSection({
  onRequestProductSpecs,
}: BrandedProductRangeSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="branded-products"
      aria-label="QTM Branded Product Range"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              03 · QTM BRANDED PRODUCT RANGE
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2rem,4vw,3.3rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              SPECIALIZED PRODUCT LINES.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Verified QTM branded product lines aligned with targeted industrial applications. Availability varies by mineral category—contact QTM for product specifications.
          </p>
        </motion.div>

        {/* Compact Architectural 6-Card Branded Product Showcase */}
        <div className="mt-10 grid gap-px bg-[#F3F0EA]/10 sm:grid-cols-2 lg:grid-cols-3">
          {QTM_BRANDED_PRODUCTS.map((product, idx) => (
            <motion.article
              key={product.id}
              data-testid={`branded-product-${product.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.04 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between bg-[#08090B] p-6 transition-colors duration-500 hover:bg-[#0D0F14] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#C9A468] transition-transform duration-500 group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#C9A468] uppercase">
                    {product.applicationDomain}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#8C8578]">
                    {product.index}
                  </span>
                </div>

                <h3 className="mt-4 font-editorial text-2xl font-light tracking-[0.01em] text-[#F3F0EA] sm:text-3xl">
                  {product.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
                  {product.description}
                </p>

                <p className="mt-4 font-mono text-[11px] text-[#8C8578]">
                  Contact QTM for product specifications.
                </p>
              </div>

              <div className="mt-6 border-t border-[#F3F0EA]/10 pt-4">
                <button
                  type="button"
                  data-testid={`request-product-${product.id}`}
                  onClick={() => onRequestProductSpecs(product.name)}
                  className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.2em] text-[#C9A468] uppercase transition-colors group-hover:text-[#F3F0EA]"
                >
                  <span>REQUEST SPECIFICATIONS</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
