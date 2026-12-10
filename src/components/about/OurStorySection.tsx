"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function OurStorySection() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const primaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["-5%", "5%"]
  );
  const secondaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["8%", "-8%"]
  );

  return (
    <section
      id="our-story"
      aria-label="Our Story"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-24 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Story Narrative */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              01 · OUR STORY
            </p>

            <h2 className="mt-5 font-editorial text-[clamp(2.2rem,4.3vw,3.65rem)] font-light leading-[1.04] tracking-[0.02em] text-[#F3F0EA]">
              FROM MINERAL ORIGINS
              <span className="mt-1.5 block text-[#C9A468]">
                TO INDUSTRIAL POSSIBILITIES.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#B5AEA1]">
              <p>
                Quantum Terra Minerals™ began in Gujarat in 1989 with a focused foundation in China Clay (Kaolin)—working close to the region&apos;s natural mineral deposits to supply consistent raw materials for industrial use.
              </p>
              <p>
                As industrial requirements evolved, the company steadily broadened its mineral portfolio beyond kaolin into Bentonite, Ball Clay, Silica Sand, Bauxite, Quartz, and specialized Performance Minerals.
              </p>
              <p>
                Guided by decades of mineral industry experience, dedicated processing operations, and a long-term industrial outlook, QTM continues to connect raw geological resources with the practical technical demands of domestic and international manufacturers.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#F3F0EA]/10 pt-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                  FOUNDED
                </p>
                <p className="mt-2 font-editorial text-3xl font-light text-[#F3F0EA]">
                  1989
                </p>
                <p className="mt-1 text-xs text-[#8C8578]">Gujarat, India</p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.24em] text-[#8C8578] uppercase">
                  FOUNDATIONAL MINERAL
                </p>
                <p className="mt-2 font-editorial text-3xl font-light text-[#C9A468]">
                  Kaolin
                </p>
                <p className="mt-1 text-xs text-[#8C8578]">China Clay Origins</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Asymmetric Mineral Photography Composition */}
          <div ref={galleryRef} className="relative lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-12 sm:items-end">
              {/* Primary Large Vertical Kaolin Plate */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative sm:col-span-8"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F3F0EA]/12 bg-[#14161A]">
                  <motion.div
                    style={{ y: primaryImageY }}
                    className="relative -top-[6%] h-[112%] w-full"
                  >
                    <Image
                      src="/images/minerals/kaolin.jpg"
                      alt="Raw high-purity chalky white China Clay / Kaolin specimen"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-[#08090B]/15" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#F3F0EA]/85 uppercase">
                    <span>CHINA CLAY / KAOLIN</span>
                    <span className="text-[#C9A468]">FOUNDATION · 1989</span>
                  </div>
                </div>
              </motion.div>

              {/* Offset Secondary Mineral Plate */}
              <motion.div
                style={{ y: secondaryImageY }}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative sm:col-span-4 sm:-ml-10 sm:mb-10"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#B08D57]/30 bg-[#14161A] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  <Image
                    src="/images/minerals/quartz.jpg"
                    alt="Natural translucent crystalline Quartz mineral specimen"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 22vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 font-mono text-[10px] tracking-[0.2em] text-[#F3F0EA]/85 uppercase">
                    MULTI-MINERAL EXPANSION
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Subtle Horizontal Mineral Note Strip */}
            <div className="mt-8 border border-[#F3F0EA]/10 bg-[#14161A]/45 px-6 py-5">
              <p className="font-mono text-[11px] tracking-[0.24em] text-[#C9A468] uppercase">
                LONG-TERM INDUSTRIAL VISION
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
                From regional mineral origins in Kutch, Gujarat to serving diverse industrial sectors, QTM focuses on disciplined processing, technical consistency, and steady stewardship across generations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
