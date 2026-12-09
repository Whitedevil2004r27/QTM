"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { SCENE_DEFINITIONS, getTransformationStage } from "@/lib/scenes";
import type { SceneIndex } from "@/types/intro";

interface WebGLFallbackProps {
  progress: number;
  activeScene: SceneIndex;
  onExploreQTM: () => void;
  onDiscoverMinerals: () => void;
  onReplayIntro: () => void;
}

export function WebGLFallback({
  progress,
  activeScene,
  onExploreQTM,
  onDiscoverMinerals,
  onReplayIntro,
}: WebGLFallbackProps) {
  const scene = SCENE_DEFINITIONS[activeScene];
  const stage = getTransformationStage(progress);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08090B]">
      {/* Architectural SVG geological background reacting to scroll progress */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="qtmBrassGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#B08D57" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#14161A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#08090B" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#qtmBrassGlow)" />
        <path
          d={`M0,${520 - progress * 140} Q360,${440 - progress * 90} 720,${500 - progress * 110} T1440,${470 - progress * 120} L1440,900 L0,900 Z`}
          fill="#14161A"
          opacity="0.85"
        />
        <path
          d={`M0,${630 - progress * 110} Q420,${570 - progress * 80} 840,${620 - progress * 95} T1440,${595 - progress * 85} L1440,900 L0,900 Z`}
          fill="#0E1014"
          opacity="0.92"
        />
        <path
          d={`M0,${740 - progress * 75} Q520,${695 - progress * 55} 980,${735 - progress * 65} T1440,${715 - progress * 60} L1440,900 L0,900 Z`}
          fill="#08090B"
        />
      </svg>

      {/* Scene 01-04 Editorial Narrative */}
      {activeScene < 4 && (
        <motion.div
          key={scene.code}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl px-6 text-center"
        >
          {scene.eyebrow && (
            <p className="font-mono text-[10px] tracking-[0.34em] text-[#B08D57] uppercase">
              {scene.eyebrow}
            </p>
          )}
          {scene.headline && (
            <h2 className="mt-5 font-editorial text-[clamp(1.6rem,3.6vw,3rem)] font-light tracking-[0.06em] text-[#F3F0EA]">
              {scene.headline}
            </h2>
          )}
          {!scene.headline && scene.subline && (
            <h2 className="mt-5 font-editorial text-[clamp(1.5rem,3vw,2.5rem)] font-light tracking-[0.06em] text-[#F3F0EA]">
              {scene.subline}
            </h2>
          )}
          {activeScene === 3 && (
            <p className="mt-4 font-mono text-[11px] tracking-[0.28em] text-[#8C8578] uppercase">
              {stage}
            </p>
          )}
        </motion.div>
      )}

      {/* Scene 05-06 Fallback Identity & CTAs */}
      {activeScene >= 4 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 flex max-w-2xl flex-col items-center px-6 text-center"
        >
          <Image
            src="/brand/logo.webp"
            alt="Quantum Terra Minerals"
            width={1194}
            height={307}
            className="mb-6 h-auto w-[min(260px,68vw)] object-contain"
          />
          <h1 className="font-sans text-xl sm:text-3xl font-semibold tracking-[0.24em] text-[#F3F0EA] uppercase">
            QUANTUM TERRA MINERALS™
          </h1>
          <p className="mt-3 font-editorial text-lg sm:text-xl font-light text-[#F3F0EA]/90">
            Empowering Industries Through Sustainable Mineral Excellence.
          </p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.32em] text-[#B08D57] uppercase">
            Since 1989 | India
          </p>

          {activeScene === 5 && (
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onExploreQTM}
                className="border border-[#B08D57] bg-[#B08D57] px-7 py-3 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase"
              >
                EXPLORE QTM →
              </button>
              <button
                type="button"
                onClick={onDiscoverMinerals}
                className="border border-[#8C8578]/50 bg-[#14161A] px-7 py-3 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase"
              >
                DISCOVER OUR MINERALS
              </button>
              <button
                type="button"
                onClick={onReplayIntro}
                className="font-mono text-[10px] tracking-[0.28em] text-[#8C8578] uppercase hover:text-[#B08D57]"
              >
                ↺ REPLAY
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
