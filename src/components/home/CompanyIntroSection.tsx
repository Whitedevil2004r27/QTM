"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface CompanyIntroSectionProps {
  onOpenEnquiry: () => void;
}

export function CompanyIntroSection({ onOpenEnquiry }: CompanyIntroSectionProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  void onOpenEnquiry;

  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="about"
      aria-label="Company Introduction"
      className="relative border-t border-[#F3F0EA]/10 bg-[#08090B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Editorial Geological Visual with Subtle Parallax */}
          <motion.div
            ref={imageWrapRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#F3F0EA]/10 bg-[#14161A] lg:aspect-[4/4.6]">
              <motion.div
                style={{ y: imageY }}
                className="relative h-[116%] w-full -top-[8%]"
              >
                <Image
                  src="/images/editorial/gujarat-geology.jpg"
                  alt="Natural stratified geological rock formations in warm low-angle light"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-[#08090B]/20" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#F3F0EA]/85 uppercase">
                <span>ORIGIN · GUJARAT, INDIA</span>
                <span className="text-[#C9A468]">EST. 1989</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Company Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              01 · COMPANY INTRODUCTION
            </p>

            <h2 className="mt-5 font-editorial text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              BUILT ON MINERAL EXPERTISE. SINCE 1989.
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#B5AEA1]">
              <p>
                Founded in Gujarat, India in 1989 with roots in China Clay (Kaolin) extraction, Quantum Terra Minerals™ has grown from a single regional mining operation into an integrated industrial and performance minerals group.
              </p>
              <p>
                Across three decades of geological stewardship, QTM has expanded across resource development, multi-stage mineral processing, quality assurance, and global supply—delivering dependable mineral inputs tailored to modern manufacturing.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                data-testid="about-heritage-link"
                className="group inline-flex items-center gap-3 border-b border-[#C9A468] pb-2 font-sans text-xs font-semibold tracking-[0.22em] text-[#C9A468] uppercase transition-colors hover:border-[#F3F0EA] hover:text-[#F3F0EA] focus:outline-none"
              >
                <span>EXPLORE OUR HERITAGE &amp; STORY</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Responsible Stewardship Anchor Band for Sustainability Nav Link */}
        <div
          id="sustainability"
          className="mt-20 grid gap-px overflow-hidden border border-[#F3F0EA]/10 bg-[#F3F0EA]/10 md:grid-cols-3"
        >
          <div className="group bg-[#08090B] p-6 transition-colors duration-500 hover:bg-[#111318] sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
              RESPONSIBLE SOURCING
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
              Long-term geological planning anchored in Gujarat since 1989, prioritizing disciplined extraction and land stewardship.
            </p>
          </div>

          <div className="group bg-[#08090B] p-6 transition-colors duration-500 hover:bg-[#111318] sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#F3F0EA] uppercase">
              PROCESS EFFICIENCY
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
              Controlled beneficiation and in-house quality verification minimizing waste across mineral grades.
            </p>
          </div>

          <div className="group bg-[#08090B] p-6 transition-colors duration-500 hover:bg-[#111318] sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#F3F0EA] uppercase">
              GLOBAL ORIENTATION
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
              Supporting international industrial partners with reliable supply continuity and technical responsiveness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
