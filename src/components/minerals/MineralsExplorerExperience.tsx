"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QTM_MINERAL_GALLERY } from "@/data/qtm";
import { HomepageNavbar } from "@/components/home/HomepageNavbar";
import { HomepageFooter } from "@/components/home/HomepageFooter";
import { EnquiryDrawer } from "@/components/home/EnquiryDrawer";
import { MineralsHeroSection } from "@/components/minerals/MineralsHeroSection";
import { MineralGalleryGrid } from "@/components/minerals/MineralGalleryGrid";
import { MineralDetailStage } from "@/components/minerals/MineralDetailStage";
import { BrandedProductRangeSection } from "@/components/minerals/BrandedProductRangeSection";
import { TechnicalSupportSection } from "@/components/minerals/TechnicalSupportSection";

interface EnquiryConfig {
  open: boolean;
  mineral: string;
  purpose: string;
  productLine: string;
}

export function MineralsExplorerExperience() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [enquiry, setEnquiry] = useState<EnquiryConfig>({
    open: false,
    mineral: "",
    purpose: "",
    productLine: "",
  });

  // Backwards-compatible query support (?mineral=<slug>)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawSlug = params.get("mineral");
    if (!rawSlug) return;
    const normalized = rawSlug === "china-clay-kaolin" ? "kaolin" : rawSlug;
    const matchIdx = QTM_MINERAL_GALLERY.findIndex((m) => m.slug === normalized);
    if (matchIdx >= 0) {
      setActiveIndex(matchIdx);
    }
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
      window.scrollTo({
        top: targetY,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [prefersReduced]
  );

  const handleSelectMineral = useCallback(
    (nextIndex: number) => {
      const bounded = Math.max(
        0,
        Math.min(QTM_MINERAL_GALLERY.length - 1, nextIndex)
      );
      if (bounded === activeIndex) return;
      setDirection(bounded > activeIndex ? 1 : -1);
      setActiveIndex(bounded);
    },
    [activeIndex]
  );

  const openEnquiry = useCallback(
    (mineral = "", purpose = "", productLine = "") => {
      setEnquiry({ open: true, mineral, purpose, productLine });
    },
    []
  );

  return (
    <motion.main
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#08090B] text-[#F3F0EA]"
    >
      <HomepageNavbar
        mode="minerals"
        onOpenEnquiry={() => openEnquiry("", "Mineral Enquiry", "")}
      />

      <MineralsHeroSection
        onExploreCollection={() => scrollToSection("mineral-collection")}
      />

      <MineralGalleryGrid
        activeIndex={activeIndex}
        onQuickPreview={handleSelectMineral}
      />

      <MineralDetailStage
        activeIndex={activeIndex}
        direction={direction}
        onSelectIndex={handleSelectMineral}
        onRequestSpecification={(mineralName) =>
          openEnquiry(mineralName, "Request Specifications", "")
        }
        onRequestSample={(mineralName) =>
          openEnquiry(mineralName, "Request Sample", "")
        }
        onContactTechnical={(mineralName) =>
          openEnquiry(mineralName, "Contact Technical Team", "")
        }
      />

      <BrandedProductRangeSection
        onRequestProductSpecs={(productName) =>
          openEnquiry("", "Request Specifications", productName)
        }
      />

      <TechnicalSupportSection
        onRequestSpecifications={() =>
          openEnquiry(
            QTM_MINERAL_GALLERY[activeIndex].name,
            "Request Specifications",
            ""
          )
        }
        onRequestSample={() =>
          openEnquiry(
            QTM_MINERAL_GALLERY[activeIndex].name,
            "Request Sample",
            ""
          )
        }
        onContactTeam={() =>
          openEnquiry(
            QTM_MINERAL_GALLERY[activeIndex].name,
            "Contact Technical Team",
            ""
          )
        }
      />

      <HomepageFooter mode="minerals" />

      <EnquiryDrawer
        open={enquiry.open}
        initialMineral={enquiry.mineral}
        initialPurpose={enquiry.purpose}
        initialProductLine={enquiry.productLine}
        onClose={() => setEnquiry((prev) => ({ ...prev, open: false }))}
      />
    </motion.main>
  );
}
