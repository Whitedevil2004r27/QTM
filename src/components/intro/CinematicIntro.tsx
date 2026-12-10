"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SCENE_DEFINITIONS,
  TRANSFORMATION_STAGES,
  clamp01,
  getSceneForProgress,
  getTransformationStage,
} from "@/lib/scenes";
import { detectDeviceTier, detectWebGLSupport, type DeviceTierConfig } from "@/lib/webgl";
import { LoadingScreen } from "@/components/intro/LoadingScreen";
import { BrandReveal } from "@/components/intro/BrandReveal";
import { IntroHud, IntroNavigation } from "@/components/intro/IntroNavigation";
import { WebGLFallback } from "@/components/intro/WebGLFallback";
import type {
  IntroTimelineRef,
  SceneIndex,
  TransformationStage,
  WebGLSupportStatus,
} from "@/types/intro";

const CinematicCanvas = dynamic(() => import("@/components/intro/CinematicCanvas"), {
  ssr: false,
});

const SSR_SAFE_TIER: DeviceTierConfig = {
  isMobile: false,
  reducedMotion: false,
  dpr: [1, 1.75],
  transformParticleCount: 4200,
  ambientDustCount: 420,
};

export function CinematicIntro() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const virtualProgressRef = useRef(0);
  const userScrolledRef = useRef(false);

  const timelineRef = useRef<IntroTimelineRef>({
    rawProgress: 0,
    smoothedProgress: 0,
    introBreath: 0,
    mouseX: 0,
    mouseY: 0,
    activeScene: 0,
    isMobile: false,
    reducedMotion: false,
  });

  const [webglStatus, setWebglStatus] = useState<WebGLSupportStatus>("checking");
  const [deviceTier, setDeviceTier] = useState<DeviceTierConfig>(SSR_SAFE_TIER);
  const [loadProgress, setLoadProgress] = useState(12);
  const [assetsDone, setAssetsDone] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [introReady, setIntroReady] = useState(false);

  const [activeScene, setActiveScene] = useState<SceneIndex>(0);
  const [transformStage, setTransformStage] =
    useState<TransformationStage>("EXTRACTION");
  const [fallbackProgress, setFallbackProgress] = useState(0);
  const [mobilePlaying, setMobilePlaying] = useState(false);
  const [introInView, setIntroInView] = useState(true);

  // Initialize environment detection & WebGL check on client mount
  useEffect(() => {
    const tier = detectDeviceTier();
    setDeviceTier(tier);
    timelineRef.current.isMobile = tier.isMobile;
    timelineRef.current.reducedMotion = tier.reducedMotion;

    const supported = detectWebGLSupport();
    setWebglStatus(supported ? "supported" : "unsupported");

    if (!supported) {
      setLoadProgress(100);
      setAssetsDone(true);
    }

    if (tier.isMobile && !tier.reducedMotion) {
      setMobilePlaying(true);
    }

    const handleResize = () => {
      const next = detectDeviceTier();
      setDeviceTier(next);
      timelineRef.current.isMobile = next.isMobile;
      timelineRef.current.reducedMotion = next.reducedMotion;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Preloader dismissal with smooth minimum aesthetic hold & safety failsafe
  useEffect(() => {
    if (!assetsDone) {
      const failsafe = window.setTimeout(() => {
        setLoadProgress(100);
        setAssetsDone(true);
      }, 2800);
      return () => window.clearTimeout(failsafe);
    }

    const timer = window.setTimeout(() => {
      setLoaderVisible(false);
      setIntroReady(true);
    }, 420);
    return () => window.clearTimeout(timer);
  }, [assetsDone]);

  // Subtle mouse parallax tracking (desktop / fine pointer)
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (timelineRef.current.reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      timelineRef.current.mouseX = nx;
      timelineRef.current.mouseY = ny;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const syncDiscreteState = useCallback((p: number) => {
    const nextScene = getSceneForProgress(p);
    if (nextScene !== timelineRef.current.activeScene) {
      timelineRef.current.activeScene = nextScene;
      setActiveScene(nextScene);
    }
    if (nextScene === 3) {
      const st = getTransformationStage(p);
      setTransformStage((prev) => (prev === st ? prev : st));
    }
    if (webglStatus === "unsupported") {
      setFallbackProgress(p);
    }
  }, [webglStatus]);

  // GSAP ScrollTrigger scroll-driven storytelling
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const runway = runwayRef.current;
    if (!runway) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runway,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = clamp01(self.progress);
          if (window.scrollY > 14) {
            userScrolledRef.current = true;
            setMobilePlaying(false);
          }
          if (userScrolledRef.current || !timelineRef.current.isMobile) {
            timelineRef.current.rawProgress = p;
            syncDiscreteState(p);
          }
        },
      });
    }, runwayRef);

    return () => ctx.revert();
  }, [syncDiscreteState]);

  // Mobile non-scroll guided playback loop (stops automatically if user scrolls or reaches Scene 06)
  useEffect(() => {
    if (!introReady || !deviceTier.isMobile || !mobilePlaying || deviceTier.reducedMotion) {
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.08);
      lastTs = now;

      if (!userScrolledRef.current) {
        const nextP = Math.min(0.97, virtualProgressRef.current + dt / 22);
        virtualProgressRef.current = nextP;
        timelineRef.current.rawProgress = nextP;
        syncDiscreteState(nextP);

        if (nextP >= 0.97) {
          setMobilePlaying(false);
          return;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [introReady, deviceTier.isMobile, deviceTier.reducedMotion, mobilePlaying, syncDiscreteState]);

  const handleLoadProgress = useCallback((p: number, done: boolean) => {
    setLoadProgress((prev) => Math.max(prev, Math.round(p)));
    if (done) {
      setLoadProgress(100);
      setAssetsDone(true);
    }
  }, []);

  const handleContextLost = useCallback(() => {
    setWebglStatus("unsupported");
  }, []);

  const jumpToProgress = useCallback(
    (targetProgress: number) => {
      const clamped = clamp01(targetProgress);
      const runway = runwayRef.current;

      // On mobile without scroll, allow immediate guided chapter jumps without forcing scroll
      if (timelineRef.current.isMobile && !userScrolledRef.current) {
        virtualProgressRef.current = clamped;
        timelineRef.current.rawProgress = clamped;
        syncDiscreteState(clamped);
        return;
      }

      if (!runway) return;
      const scrollable = runway.offsetHeight - window.innerHeight;
      const top = runway.offsetTop + scrollable * clamped;
      window.scrollTo({
        top,
        behavior: timelineRef.current.reducedMotion ? "auto" : "smooth",
      });
    },
    [syncDiscreteState]
  );

  const handleSkipIntro = useCallback(() => {
    setMobilePlaying(false);
    jumpToProgress(0.97);
  }, [jumpToProgress]);

  const handleReplayIntro = useCallback(() => {
    virtualProgressRef.current = 0;
    userScrolledRef.current = false;
    timelineRef.current.rawProgress = 0;
    timelineRef.current.introBreath = 0.06;
    syncDiscreteState(0);

    window.scrollTo({
      top: 0,
      behavior: timelineRef.current.reducedMotion ? "auto" : "smooth",
    });

    if (timelineRef.current.isMobile && !timelineRef.current.reducedMotion) {
      setMobilePlaying(true);
    }
  }, [syncDiscreteState]);

  // Pause 3D render loop when scrolled past Step 01, and listen for Step 02 Replay events
  useEffect(() => {
    const runway = runwayRef.current;
    let observer: IntersectionObserver | null = null;
    if (runway && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => setIntroInView(entry.isIntersecting),
        { threshold: 0.01 }
      );
      observer.observe(runway);
    }

    const onReplayEvent = () => handleReplayIntro();
    window.addEventListener("qtm:replay-intro", onReplayEvent);

    return () => {
      observer?.disconnect();
      window.removeEventListener("qtm:replay-intro", onReplayEvent);
    };
  }, [handleReplayIntro]);

  const handleSelectScene = useCallback(
    (index: SceneIndex) => {
      setMobilePlaying(false);
      const target = SCENE_DEFINITIONS[index].anchorProgress;
      jumpToProgress(target);
    },
    [jumpToProgress]
  );

  const handlePrevScene = useCallback(() => {
    const prev = Math.max(0, activeScene - 1) as SceneIndex;
    handleSelectScene(prev);
  }, [activeScene, handleSelectScene]);

  const handleNextScene = useCallback(() => {
    const next = Math.min(5, activeScene + 1) as SceneIndex;
    handleSelectScene(next);
  }, [activeScene, handleSelectScene]);

  const scrollToElementId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: timelineRef.current.reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const handleExploreQTM = useCallback(() => {
    scrollToElementId("explore-qtm");
  }, [scrollToElementId]);

  const handleDiscoverMinerals = useCallback(() => {
    scrollToElementId("discover-minerals");
  }, [scrollToElementId]);

  const activeSceneDef = SCENE_DEFINITIONS[activeScene];

  return (
    <>
      <LoadingScreen visible={loaderVisible} progress={loadProgress} />

      <div
        ref={runwayRef}
        className="relative w-full bg-[#08090B]"
        style={{ height: deviceTier.isMobile ? "420vh" : "600vh" }}
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#08090B]">
          {/* 3D WebGL Viewport OR Art-Directed Fallback */}
          {webglStatus === "supported" ? (
            <CinematicCanvas
              timelineRef={timelineRef}
              dpr={deviceTier.dpr}
              isActive={introInView}
              transformParticleCount={deviceTier.transformParticleCount}
              ambientDustCount={deviceTier.ambientDustCount}
              onLoadProgress={handleLoadProgress}
              onContextLost={handleContextLost}
              introReady={introReady}
            />
          ) : webglStatus === "unsupported" ? (
            <WebGLFallback
              progress={fallbackProgress}
              activeScene={activeScene}
              onExploreQTM={handleExploreQTM}
              onDiscoverMinerals={handleDiscoverMinerals}
              onReplayIntro={handleReplayIntro}
            />
          ) : null}

          {/* Atmospheric Film Grain + Vignette */}
          <div className="cinema-vignette pointer-events-none absolute inset-0 z-10" />
          <div className="cinema-grain pointer-events-none absolute inset-0 z-10 opacity-[0.03]" />

          {/* Editorial Narrative Overlays — Scenes 01 to 04 */}
          {webglStatus === "supported" && (
            <div
              className={`pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-6 pb-24 sm:px-14 sm:pb-16 ${
                activeScene < 4
                  ? "bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/20 via-30% to-transparent"
                  : ""
              }`}
            >
              <AnimatePresence mode="wait">
                {activeScene === 0 && (
                  <motion.div
                    key="scene-01"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 16 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto flex max-w-3xl flex-col items-center text-center"
                  >
                    <p className="font-mono text-[10px] tracking-[0.38em] text-[#B08D57] uppercase">
                      {activeSceneDef.eyebrow}
                    </p>
                    <h2 className="mt-4 font-editorial text-[clamp(1.45rem,3.3vw,2.75rem)] font-light tracking-[0.08em] text-[#F3F0EA]">
                      EVERYTHING BEGINS BENEATH THE SURFACE.
                    </h2>
                    <div className="mt-7 flex flex-col items-center gap-2">
                      <span className="font-mono text-[9px] tracking-[0.34em] text-[#8C8578] uppercase">
                        {deviceTier.isMobile ? "SCROLL OR USE CONTROLS" : "SCROLL TO DESCEND"}
                      </span>
                      <span className="block h-6 w-px bg-gradient-to-b from-[#B08D57] to-transparent" />
                    </div>
                  </motion.div>
                )}

                {activeScene === 1 && (
                  <motion.div
                    key="scene-02"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl border-l border-[#B08D57]/55 pl-4 sm:pl-6"
                  >
                    <p className="font-mono text-[10px] tracking-[0.36em] text-[#B08D57] uppercase">
                      {activeSceneDef.eyebrow}
                    </p>
                    <p className="mt-2 font-editorial text-[clamp(1.3rem,2.6vw,2.1rem)] font-light tracking-[0.04em] text-[#F3F0EA]">
                      {activeSceneDef.subline}
                    </p>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.26em] text-[#8C8578] uppercase">
                      BASALT OVERBURDEN · SEDIMENTARY LAYERS · MINERAL SEAM
                    </p>
                  </motion.div>
                )}

                {activeScene === 2 && (
                  <motion.div
                    key="scene-03"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-3xl text-center"
                  >
                    <p className="font-mono text-[10px] tracking-[0.36em] text-[#B08D57] uppercase">
                      {activeSceneDef.eyebrow} · {activeSceneDef.subline}
                    </p>
                    <h2 className="mt-3 font-editorial text-[clamp(1.4rem,3vw,2.55rem)] font-light tracking-[0.06em] text-[#F3F0EA]">
                      DISCOVERING THE MATERIALS THAT SHAPE INDUSTRY.
                    </h2>
                  </motion.div>
                )}

                {activeScene === 3 && (
                  <motion.div
                    key="scene-04"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto flex max-w-2xl flex-col items-center text-center"
                  >
                    <p className="font-mono text-[10px] tracking-[0.36em] text-[#B08D57] uppercase">
                      {activeSceneDef.eyebrow}
                    </p>
                    <p className="mt-2 font-editorial text-[clamp(1.25rem,2.5vw,2rem)] font-light tracking-[0.04em] text-[#F3F0EA]">
                      {activeSceneDef.subline}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                      {TRANSFORMATION_STAGES.map((st) => {
                        const active = st.id === transformStage;
                        return (
                          <span
                            key={st.id}
                            className={`font-mono text-[10px] tracking-[0.26em] uppercase transition-colors duration-300 ${
                              active
                                ? "border-b border-[#B08D57] pb-1 text-[#F3F0EA]"
                                : "pb-1 text-[#8C8578]/55"
                            }`}
                          >
                            {st.id}
                          </span>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Scene 05 & 06: Brand Reveal + Enter QTM */}
          {webglStatus === "supported" && (
            <>
              <BrandReveal
                visible={activeScene >= 4}
                isSceneSix={activeScene === 5}
              />
              <IntroNavigation
                visible={activeScene === 5}
                onExploreQTM={handleExploreQTM}
                onDiscoverMinerals={handleDiscoverMinerals}
                onReplayIntro={handleReplayIntro}
              />
            </>
          )}

          {/* Persistent Minimal HUD, Skip Intro, Replay & Mobile Controls */}
          <IntroHud
            activeScene={activeScene}
            isMobile={deviceTier.isMobile}
            mobilePlaying={mobilePlaying}
            onSkipIntro={handleSkipIntro}
            onReplayIntro={handleReplayIntro}
            onSelectScene={handleSelectScene}
            onToggleMobilePlay={() => setMobilePlaying((v) => !v)}
            onPrevScene={handlePrevScene}
            onNextScene={handleNextScene}
          />
        </div>
      </div>
    </>
  );
}
