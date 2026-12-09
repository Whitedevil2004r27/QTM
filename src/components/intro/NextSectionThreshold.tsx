"use client";

import React from "react";

interface NextSectionThresholdProps {
  onReplayIntro: () => void;
}

export function NextSectionThreshold({ onReplayIntro }: NextSectionThresholdProps) {
  return (
    <section
      id="explore-qtm"
      aria-label="Quantum Terra Minerals Overview Threshold"
      className="relative z-10 border-t border-[#B08D57]/20 bg-[#08090B] px-6 py-24 sm:px-12 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.34em] text-[#B08D57] uppercase">
              QUANTUM TERRA MINERALS™ · STEP 01 COMPLETE
            </p>
            <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-light leading-tight tracking-[0.02em] text-[#F3F0EA]">
              Responsibly sourcing and processing high-purity industrial and performance minerals since 1989.
            </h2>
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="self-start border border-[#8C8578]/40 bg-[#14161A] px-6 py-3 font-mono text-[10px] tracking-[0.26em] text-[#F3F0EA] uppercase transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
          >
            ↺ REPLAY CINEMATIC INTRO
          </button>
        </div>

        <div
          id="discover-minerals"
          className="mt-16 grid gap-6 border-t border-[#14161A] pt-12 sm:grid-cols-3"
        >
          {[
            {
              name: "KAOLIN",
              origin: "China Clay",
              note: "Core mineral heritage established since 1989 in Gujarat, India.",
            },
            {
              name: "BENTONITE",
              origin: "Performance Clay",
              note: "Processed for demanding industrial and foundry applications.",
            },
            {
              name: "SILICA SAND",
              origin: "Industrial Quartz",
              note: "Supplied across ceramics, paper, paint, rubber, and plastics.",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="border border-[#14161A] bg-[#14161A]/45 p-6 transition-colors hover:border-[#B08D57]/35"
            >
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#B08D57] uppercase">
                {item.origin}
              </p>
              <h3 className="mt-2 font-sans text-sm font-semibold tracking-[0.22em] text-[#F3F0EA] uppercase">
                {item.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8C8578]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
