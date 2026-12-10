"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface BrandRevealProps {
  visible: boolean;
  isSceneSix: boolean;
}

export function BrandReveal({ visible, isSceneSix }: BrandRevealProps) {
  return (
    <motion.div
      aria-hidden={!visible}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? (isSceneSix ? -44 : 0) : 28,
        scale: visible ? 1 : 0.975,
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center ${
        visible ? "visible" : "invisible"
      }`}
    >
      {/* Subtle dark obsidian & brass halo behind official QTM logo */}
      <div
        className="pointer-events-none absolute h-[340px] w-[min(680px,92vw)] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(20,22,26,0.92) 0%, rgba(176,141,87,0.12) 48%, rgba(8,9,11,0) 78%)",
        }}
      />

      <div className="relative flex max-w-3xl flex-col items-center">
        {/* Official Company Logo */}
        <motion.div
          initial={false}
          animate={{
            opacity: visible ? 1 : 0,
            scale: visible ? 1 : 0.94,
          }}
          transition={{ duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 flex items-center justify-center px-4 py-2"
        >
          <Image
            src="/brand/logo.webp"
            alt="Quantum Terra Minerals"
            width={1194}
            height={307}
            priority
            className="h-auto w-[min(270px,68vw)] sm:w-[340px] object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.9)]"
          />
        </motion.div>

        {/* Hairline Metallic Brass Divider */}
        <motion.div
          initial={false}
          animate={{ scaleX: visible ? 1 : 0, opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#B08D57] to-transparent"
        />

        {/* Verbatim Brand Identity */}
        <h1 className="font-sans text-[clamp(1.25rem,3vw,2.35rem)] font-semibold tracking-[0.26em] text-[#F3F0EA] uppercase">
          QUANTUM TERRA MINERALS™
        </h1>

        <p className="mt-4 max-w-xl font-editorial text-[clamp(1.2rem,2.3vw,1.65rem)] font-light leading-relaxed tracking-[0.02em] text-[#F3F0EA]/90">
          Empowering Industries Through Sustainable Mineral Excellence.
        </p>

        <div className="mt-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.34em] text-[#B08D57] uppercase">
          <span className="inline-block h-px w-6 bg-[#B08D57]/60" />
          <span>Since 1989 | India</span>
          <span className="inline-block h-px w-6 bg-[#B08D57]/60" />
        </div>
      </div>
    </motion.div>
  );
}
