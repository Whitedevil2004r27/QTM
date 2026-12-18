"use client";

import React, { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";
import { IndustriesHeroSection } from "@/components/industries/IndustriesHeroSection";
import { IndustryDiscoveryGallery } from "@/components/industries/IndustryDiscoveryGallery";
import { IndustriesConnectionsBand } from "@/components/industries/IndustriesConnectionsBand";
import { IndustriesClosingCta } from "@/components/industries/IndustriesClosingCta";

export function IndustriesExplorerExperience() {
  const prefersReduced = useReducedMotion();
  const [enquiry, setEnquiry] = useState<{
    open: boolean;
    purpose: string;
    industry: string;
  }>({ open: false, purpose: "", industry: "" });

  const scrollToDiscovery = useCallback(() => {
    const el = document.getElementById("industry-discovery");
    if (!el) return;
    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [prefersReduced]);

  const openEnquiry = useCallback((purpose: string, industry = "") => {
    setEnquiry({ open: true, purpose, industry });
  }, []);

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F3F0EA]">
      <HomepageNavbar
        mode="industries"
        onOpenEnquiry={() => openEnquiry("Industry Enquiry")}
      />

      <IndustriesHeroSection onExploreIndustries={scrollToDiscovery} />

      <IndustryDiscoveryGallery />

      <IndustriesConnectionsBand />

      <IndustriesClosingCta
        onRequestTechnicalSupport={() =>
          openEnquiry("Request Technical Support")
        }
        onContactQTM={() => openEnquiry("Contact QTM")}
      />

      <HomepageFooter mode="industries" />

      <EnquiryDrawer
        open={enquiry.open}
        initialIndustry={enquiry.industry}
        initialPurpose={enquiry.purpose}
        onClose={() => setEnquiry((prev) => ({ ...prev, open: false }))}
      />
    </main>
  );
}
