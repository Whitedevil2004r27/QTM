"use client";

import React from "react";
import { motion } from "framer-motion";
import { SCENE_DEFINITIONS } from "@/lib/scenes";
import type { SceneIndex } from "@/types/intro";

interface IntroNavigationProps {
  visible: boolean;
  onExploreQTM: () => void;
  onDiscoverMinerals: () => void;
  onReplayIntro: () => void;
}

export function IntroNavigation({
  visible,
  onExploreQTM,
  onDiscoverMinerals,
  onReplayIntro,
}: IntroNavigationProps) {
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 22,
      }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-x-0 bottom-[13vh] sm:bottom-[15vh] z-30 flex flex-col items-center px-6 ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-5">
        <button
          type="button"
          onClick={onExploreQTM}
          data-testid="cta-explore-qtm"
          className="group relative w-full sm:w-auto overflow-hidden border border-[#B08D57] bg-[#B08D57] px-8 py-3.5 font-sans text-xs font-semibold tracking-[0.26em] text-[#08090B] uppercase transition-all duration-300 hover:bg-[#C6A169] hover:shadow-[0_0_32px_rgba(176,141,87,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F0EA]"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <span>EXPLORE QTM</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={onDiscoverMinerals}
          data-testid="cta-discover-minerals"
          className="w-full sm:w-auto border border-[#8C8578]/50 bg-[#14161A]/75 px-8 py-3.5 font-sans text-xs font-medium tracking-[0.24em] text-[#F3F0EA] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#B08D57] hover:bg-[#14161A] hover:text-[#F3F0EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
        >
          DISCOVER OUR MINERALS
        </button>
      </div>

      <button
        type="button"
        onClick={onReplayIntro}
        data-testid="cta-replay-intro"
        className="mt-5 font-mono text-[10px] tracking-[0.3em] text-[#8C8578] uppercase transition-colors hover:text-[#B08D57] focus:outline-none focus-visible:text-[#F3F0EA]"
      >
        ↺ REPLAY INTRO
      </button>
    </motion.div>
  );
}

interface IntroHudProps {
  activeScene: SceneIndex;
  isMobile: boolean;
  mobilePlaying: boolean;
  onSkipIntro: () => void;
  onReplayIntro: () => void;
  onSelectScene: (index: SceneIndex) => void;
  onToggleMobilePlay: () => void;
  onPrevScene: () => void;
  onNextScene: () => void;
}

export function IntroHud({
  activeScene,
  isMobile,
  mobilePlaying,
  onSkipIntro,
  onReplayIntro,
  onSelectScene,
  onToggleMobilePlay,
  onPrevScene,
  onNextScene,
}: IntroHudProps) {
  const showMinimalCornerMark = activeScene < 4;
  const isEndScene = activeScene >= 4;

  return (
    <>
      {/* Top Bar: Brand Micro-Mark + Skip / Replay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-4 py-4 sm:px-9 sm:py-6">
        <div
          className={`shrink-0 transition-opacity duration-500 ${
            showMinimalCornerMark ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="whitespace-nowrap font-mono text-[9px] tracking-[0.22em] text-[#F3F0EA]/75 uppercase sm:text-[10px] sm:tracking-[0.32em]">
            QTM™ <span className="text-[#B08D57]">·</span> EST. 1989
          </span>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-2 sm:gap-3.5">
          {!isEndScene && (
            <button
              type="button"
              onClick={onSkipIntro}
              data-testid="btn-skip-intro"
              className="shrink-0 whitespace-nowrap border border-[#8C8578]/35 bg-[#14161A]/75 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#F3F0EA]/90 uppercase backdrop-blur-md transition-colors hover:border-[#B08D57] hover:text-[#B08D57] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57] sm:px-3.5 sm:text-[10px] sm:tracking-[0.24em]"
            >
              SKIP INTRO →
            </button>
          )}
          {isEndScene && (
            <button
              type="button"
              onClick={onReplayIntro}
              data-testid="hud-replay-intro"
              className="shrink-0 whitespace-nowrap border border-[#8C8578]/35 bg-[#14161A]/75 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] text-[#F3F0EA]/90 uppercase backdrop-blur-md transition-colors hover:border-[#B08D57] hover:text-[#B08D57] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57] sm:px-3.5 sm:text-[10px] sm:tracking-[0.24em]"
            >
              ↺ REPLAY
            </button>
          )}
        </div>
      </div>

      {/* Desktop Right-Edge Chapter Rail */}
      <nav
        aria-label="Story chapters"
        className="pointer-events-auto absolute right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
      >
        {SCENE_DEFINITIONS.map((scene) => {
          const active = scene.index === activeScene;
          return (
            <button
              key={scene.code}
              type="button"
              onClick={() => onSelectScene(scene.index)}
              aria-label={`Jump to ${scene.label}`}
              aria-current={active ? "step" : undefined}
              className="group flex items-center gap-3 py-0.5 focus:outline-none"
            >
              <span
                className={`font-mono text-[9px] tracking-[0.26em] uppercase transition-all duration-300 ${
                  active
                    ? "translate-x-0 text-[#B08D57] opacity-100"
                    : "translate-x-1 text-[#8C8578] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {scene.code} · {scene.shortLabel}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  active
                    ? "w-7 bg-[#B08D57]"
                    : "w-3 bg-[#8C8578]/45 group-hover:w-5 group-hover:bg-[#F3F0EA]/80"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Non-Scroll Guided Playback Bar */}
      {isMobile && (
        <div className="pointer-events-auto absolute inset-x-4 bottom-4 z-40 flex items-center justify-between border border-[#8C8578]/25 bg-[#08090B]/85 px-3.5 py-2 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={onPrevScene}
            disabled={activeScene === 0}
            aria-label="Previous scene"
            className="px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F3F0EA]/85 uppercase disabled:opacity-30"
          >
            ← PREV
          </button>

          <button
            type="button"
            onClick={onToggleMobilePlay}
            data-testid="mobile-play-toggle"
            className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#B08D57] uppercase"
          >
            <span>{mobilePlaying ? "PAUSE" : "PLAY"}</span>
            <span className="text-[#8C8578]">
              {SCENE_DEFINITIONS[activeScene].code}/06
            </span>
          </button>

          <button
            type="button"
            onClick={onNextScene}
            disabled={activeScene === 5}
            aria-label="Next scene"
            className="px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F3F0EA]/85 uppercase disabled:opacity-30"
          >
            NEXT →
          </button>
        </div>
      )}
    </>
  );
}
