"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { OurStorySection } from "@/components/about/OurStorySection";
import { OurJourneyTimeline } from "@/components/about/OurJourneyTimeline";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { OurValuesSection } from "@/components/about/OurValuesSection";
import { OurPresenceSection } from "@/components/about/OurPresenceSection";
import { AboutClosingCta } from "@/components/about/AboutClosingCta";

export function AboutPageExperience() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.main
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#08090B] text-[#F3F0EA]"
    >
      <HomepageNavbar mode="about" onOpenEnquiry={() => setEnquiryOpen(true)} />

      <AboutHeroSection />

      <OurStorySection />

      <OurJourneyTimeline />

      <LeadershipSection />

      <OurValuesSection />

      <OurPresenceSection />

      <AboutClosingCta onOpenContact={() => setEnquiryOpen(true)} />

      <HomepageFooter mode="about" />

      <EnquiryDrawer open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </motion.main>
  );
}
