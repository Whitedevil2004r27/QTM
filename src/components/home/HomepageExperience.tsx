"use client";

import React, { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageHero } from "@/components/home/HomepageHero";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { MineralCollectionSection } from "@/components/home/MineralCollectionSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { EnquirySection } from "@/components/home/EnquirySection";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";

export function HomepageExperience() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryMineral, setEnquiryMineral] = useState("");
  const [enquiryIndustry, setEnquiryIndustry] = useState("");
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const openEnquiry = useCallback((mineral = "", industry = "") => {
    setEnquiryMineral(mineral);
    setEnquiryIndustry(industry);
    setEnquiryOpen(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.dispatchEvent(new CustomEvent("qtm:replay-intro"));
  }, []);

  return (
    <div className="relative z-10 bg-[#08090B]">
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#C9A468]"
        style={{ scaleX: progressScale }}
      />
      <HomepageNavbar
        onOpenEnquiry={() => openEnquiry()}
        onReplayIntro={handleReplayIntro}
      />

      <HomepageHero onReplayIntro={handleReplayIntro} />

      <CompanyIntroSection onOpenEnquiry={() => openEnquiry()} />

      <MineralCollectionSection
        onEnquireMineral={(mineral) => openEnquiry(mineral, "")}
      />

      <IndustriesSection
        onEnquireIndustry={(industry) => openEnquiry("", industry)}
      />

      <CapabilitiesSection onOpenEnquiry={() => openEnquiry()} />

      <EnquirySection onOpenEnquiry={() => openEnquiry()} />

      <HomepageFooter onReplayIntro={handleReplayIntro} />

      <EnquiryDrawer
        open={enquiryOpen}
        initialMineral={enquiryMineral}
        initialIndustry={enquiryIndustry}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
