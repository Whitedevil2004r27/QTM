"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoadingScreenProps {
  visible: boolean;
  progress: number;
}

export function LoadingScreen({ visible, progress }: LoadingScreenProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="qtm-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08090B] px-6 text-center"
        >
          <p className="font-mono text-[10px] tracking-[0.38em] text-[#B08D57] uppercase">
            QUANTUM TERRA MINERALS™
          </p>
          <p className="mt-2 font-editorial text-lg font-light tracking-[0.06em] text-[#F3F0EA]/75">
            Preparing Geological Journey
          </p>

          <div className="mt-7 w-56 sm:w-72">
            <div className="h-[1px] w-full overflow-hidden bg-[#14161A]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#8C8578] via-[#B08D57] to-[#F3F0EA]"
                initial={{ width: "0%" }}
                animate={{ width: `${clamped}%` }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </div>
            <div className="mt-2.5 flex justify-between font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
              <span>INITIALIZING</span>
              <span>{clamped}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
