"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { QTM_CAPABILITIES } from "@/data/qtm";

interface CapabilitiesSectionProps {
  onOpenEnquiry: () => void;
}

export function CapabilitiesSection({ onOpenEnquiry }: CapabilitiesSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showOverviewNote, setShowOverviewNote] = useState(false);
  const activeStage = QTM_CAPABILITIES[selectedIndex];

  return (
    <section
      id="capabilities"
      aria-label="Capabilities Preview"
      className="relative border-t border-[#F3F0EA]/10 bg-[#14161A]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#F3F0EA]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.32em] text-[#C9A468] uppercase">
              04 · CAPABILITIES PREVIEW
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.06] tracking-[0.02em] text-[#F3F0EA]">
              PRECISION THROUGH EVERY STAGE.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B5AEA1]">
            Integrated mineral processing and in-house analytical verification designed to translate raw geological consistency into dependable industrial performance.
          </p>
        </motion.div>

        {/* Architectural Split: 7 Capabilities Index + Schematic Stage Focus */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 7 Verified Capability Rows */}
          <div className="divide-y divide-[#F3F0EA]/10 border-y border-[#F3F0EA]/10 lg:col-span-7">
            {QTM_CAPABILITIES.map((cap, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  data-testid={`capability-item-${cap.index}`}
                  className={`group flex w-full items-start gap-5 py-6 text-left transition-colors duration-300 ${
                    active ? "bg-[#08090B]/85 px-5" : "px-2 hover:bg-[#08090B]/40"
                  }`}
                >
                  <span
                    className={`mt-1 font-mono text-xs tracking-[0.22em] ${
                      active ? "text-[#C9A468]" : "text-[#8C8578]"
                    }`}
                  >
                    {cap.index}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className={`font-editorial text-2xl font-light tracking-[0.02em] transition-colors ${
                          active
                            ? "text-[#F3F0EA]"
                            : "text-[#D8D3C9] group-hover:text-[#F3F0EA]"
                        }`}
                      >
                        {cap.name}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                        {cap.stageLabel}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA1]">
                      {cap.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Abstract Process Schematic & Future Capabilities Page Preview */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 flex flex-col justify-between border border-[#F3F0EA]/12 bg-[#08090B] p-8 sm:p-10">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.24em] uppercase">
                  <span className="text-[#C9A468]">STAGE {activeStage.index} / 07</span>
                  <span className="text-[#8C8578]">{activeStage.stageLabel}</span>
                </div>

                {/* Minimal Architectural Geometric Schematic (no invented facility depictions) */}
                <div className="my-8 flex h-44 items-center justify-center border border-[#F3F0EA]/10 bg-[#0D0F13]">
                  <svg
                    viewBox="0 0 260 120"
                    className="h-32 w-60"
                    aria-hidden="true"
                  >
                    <line
                      x1="20"
                      y1="60"
                      x2="240"
                      y2="60"
                      stroke="#F3F0EA"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    <line
                      x1="130"
                      y1="14"
                      x2="130"
                      y2="106"
                      stroke="#F3F0EA"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    <circle
                      cx="130"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="#8C8578"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                    <circle
                      cx="130"
                      cy="60"
                      r="28"
                      fill="none"
                      stroke="#B08D57"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="130"
                      cy="60"
                      r={10 + selectedIndex * 2.2}
                      fill="none"
                      stroke="#C9A468"
                      strokeWidth="1.5"
                    />
                    {QTM_CAPABILITIES.map((c, idx) => {
                      const angle = (idx / QTM_CAPABILITIES.length) * Math.PI * 2 - Math.PI / 2;
                      const cx = 130 + Math.cos(angle) * 44;
                      const cy = 60 + Math.sin(angle) * 44;
                      const isCurr = idx === selectedIndex;
                      return (
                        <circle
                          key={c.id}
                          cx={cx}
                          cy={cy}
                          r={isCurr ? 4.2 : 2.4}
                          fill={isCurr ? "#C9A468" : "#8C8578"}
                        />
                      );
                    })}
                  </svg>
                </div>

                <h3 className="font-editorial text-3xl font-light text-[#F3F0EA]">
                  {activeStage.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B5AEA1]">
                  {activeStage.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#F3F0EA]/10 pt-6">
                <button
                  type="button"
                  onClick={() => setShowOverviewNote((v) => !v)}
                  data-testid="capabilities-overview-link"
                  className="inline-flex items-center gap-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#F3F0EA] uppercase transition-colors hover:text-[#C9A468]"
                >
                  <span>CAPABILITIES OVERVIEW</span>
                  <span className="text-[#C9A468]">{showOverviewNote ? "−" : "→"}</span>
                </button>

                {showOverviewNote && (
                  <div className="mt-4 border border-[#F3F0EA]/10 bg-[#14161A]/75 p-4 text-xs leading-relaxed text-[#B5AEA1]">
                    <p>
                      Full technical capability breakdowns and laboratory testing summaries will expand in the dedicated Capabilities section in a future step.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenEnquiry}
                      className="mt-3 font-mono text-[11px] tracking-[0.2em] text-[#C9A468] uppercase underline underline-offset-4"
                    >
                      DISCUSS PROCESSING REQUIREMENTS →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
