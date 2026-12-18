"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface HomepageHeroProps {
  onReplayIntro: () => void;
}

export function HomepageHero({ onReplayIntro }: HomepageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Detect reduced-motion preference & track viewport visibility to save GPU when off-screen
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const el = sectionRef.current;
    let obs: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.1 }
      );
      obs.observe(el);
    }

    return () => {
      mq.removeEventListener("change", onMqChange);
      obs?.disconnect();
    };
  }, []);

  // Control video playback cleanly according to visibility, user toggle, and reduced motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;

    const shouldPlay = inView && !reducedMotion && !userPaused;
    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Ignore browser autoplay rejection gracefully; poster remains visible
        });
      }
    } else {
      video.pause();
    }
  }, [inView, reducedMotion, userPaused, videoError]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (userPaused || video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 72;
    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - headerOffset
    );
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const isPlaying = inView && !reducedMotion && !userPaused && !videoError;

  return (
    <section
      id="explore-qtm"
      ref={sectionRef}
      aria-label="Quantum Terra Minerals Hero"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden border-t border-[#B08D57]/20 bg-[#08090B]"
    >
      {/* Full-Bleed Cinematic Background Media Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]"
      >
        {/* Instant editorial poster backdrop beneath video (and reduced-motion fallback) */}
        <Image
          src="/images/editorial/gujarat-geology.jpg"
          alt=""
          fill
          priority
          className={`object-cover object-center transition-opacity duration-1000 ${
            videoReady && !videoError && !reducedMotion ? "opacity-35" : "opacity-65"
          }`}
          sizes="100vw"
        />

        {/* Silent 22s Conceptual Industrial Mineral Film Reel
            Framed with origin-top-left scale-[1.12] to preserve the quiet dark left 40%
            safe zone and center-right action while cropping the lower-right corner cleanly. */}
        {!videoError && (
          <video
            ref={videoRef}
            src="/videos/qtm-website-hero.mp4"
            poster="/images/editorial/gujarat-geology.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            data-testid="hero-background-video"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className={`h-full w-full origin-top-left scale-[1.12] object-cover object-center transition-opacity duration-1000 ${
              videoReady ? "opacity-90" : "opacity-0"
            }`}
          />
        )}

        {/* Left 40% Editorial Safe-Zone Shadow Scrim (preserves bright center-right cinematography) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090B]/94 via-[#08090B]/62 via-44% to-[#08090B]/15" />

        {/* Vertical Seamless Horizon Feathers (blends smoothly from Step 01 and into Section 03) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090B]/70 via-transparent via-35% to-[#08090B]" />

        {/* Restrained Warm Brass Atmospheric Glow behind Headline */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              "radial-gradient(ellipse 46% 52% at 22% 52%, rgba(176,141,87,0.10) 0%, rgba(8,9,11,0) 70%)",
          }}
        />
      </div>

      {/* Spacer for fixed transparent navbar */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Foreground Left-Anchored Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-14 sm:px-10 sm:py-20">
        <div className="grid w-full items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl lg:col-span-7"
          >
          <p className="font-mono text-xs tracking-[0.34em] text-[#C9A468] uppercase">
            QUANTUM TERRA MINERALS™ · ESTABLISHED 1989
          </p>

          <h1 className="mt-6 font-editorial text-[clamp(3rem,6.5vw,5.6rem)] font-light leading-[0.96] tracking-[0.02em] text-[#F3F0EA] drop-shadow-[0_10px_30px_rgba(8,9,11,0.75)]">
            MATERIALS THAT
            <span className="mt-2 block text-[#C9A468]">SHAPE INDUSTRIES.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#E3DED5]/90 sm:text-lg">
            From mineral resources to refined industrial solutions, Quantum Terra Minerals delivers mineral materials designed to support diverse industries.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => scrollTo("minerals")}
              data-testid="hero-explore-minerals"
              className="group relative overflow-hidden border border-[#C9A468] bg-[#B08D57] px-8 py-4 font-sans text-xs font-semibold tracking-[0.24em] text-[#08090B] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C6A169] hover:shadow-[0_12px_32px_rgba(176,141,87,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3F0EA]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F3F0EA]/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>EXPLORE OUR MINERALS</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("capabilities")}
              data-testid="hero-discover-capabilities"
              className="group border border-[#F3F0EA]/25 bg-[#08090B]/65 px-8 py-4 font-sans text-xs font-medium tracking-[0.22em] text-[#F3F0EA] uppercase backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A468] hover:bg-[#14161A]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              <span className="flex items-center justify-center gap-2.5">
                <span>DISCOVER OUR CAPABILITIES</span>
                <span className="text-[#C9A468] transition-transform duration-300 group-hover:translate-x-1">
                  ›
                </span>
              </span>
            </button>
          </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
            aria-label="QTM highlights"
          >
            <div className="ml-auto w-full max-w-[310px] border border-[#F3F0EA]/15 bg-[#08090B]/58 p-5 backdrop-blur-md">
              {[
                ["1989", "Established in Gujarat"],
                ["06", "Core mineral families"],
                ["09", "Industrial sectors"],
              ].map(([value, label], index) => (
                <div
                  key={label}
                  className={`flex items-end justify-between gap-5 py-4 ${
                    index > 0 ? "border-t border-[#F3F0EA]/10" : ""
                  }`}
                >
                  <span className="font-editorial text-3xl font-light text-[#F3F0EA]">
                    {value}
                  </span>
                  <span className="pb-1 text-right font-mono text-[10px] tracking-[0.18em] text-[#B5AEA1] uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Architectural Metadata & Playback Controls Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-10 sm:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F0EA]/15 pt-5">
          <span className="font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase">
            GUJARAT, INDIA · INDUSTRIAL &amp; PERFORMANCE MINERALS
          </span>

          <div className="flex flex-wrap items-center gap-5">
            {!videoError && !reducedMotion && (
              <button
                type="button"
                onClick={togglePlayback}
                data-testid="hero-video-toggle"
                aria-label={isPlaying ? "Pause background film" : "Play background film"}
                className="font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase transition-colors hover:text-[#C9A468] focus:outline-none"
              >
                {isPlaying ? "❚❚ PAUSE REEL" : "▶ PLAY REEL"}
              </button>
            )}

            <button
              type="button"
              onClick={onReplayIntro}
              data-testid="hero-replay-intro"
              className="font-mono text-[11px] tracking-[0.24em] text-[#B5AEA1] uppercase transition-colors hover:text-[#C9A468] focus:outline-none"
            >
              ↺ REPLAY CINEMATIC INTRO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
