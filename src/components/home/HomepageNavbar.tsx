"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HOMEPAGE_NAV_LINKS } from "@/data/qtm";

interface HomepageNavbarProps {
  onOpenEnquiry: () => void;
  onReplayIntro?: () => void;
  mode?: "home" | "about" | "minerals" | "industries";
}

export function HomepageNavbar({
  onOpenEnquiry,
  onReplayIntro,
  mode = "home",
}: HomepageNavbarProps) {
  const isSubpage = mode !== "home";
  const subpageActiveId =
    mode === "about"
      ? "about"
      : mode === "minerals"
      ? "minerals"
      : "industries";
  const [visible, setVisible] = useState(isSubpage);
  const [solidBg, setSolidBg] = useState(false);
  const [activeId, setActiveId] = useState<string>(
    isSubpage ? subpageActiveId : "explore-qtm"
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      if (isSubpage) {
        setVisible(true);
        setSolidBg(window.scrollY > 72);
        setActiveId(subpageActiveId);
        return;
      }

      const heroEl = document.getElementById("explore-qtm");
      if (!heroEl) return;
      const heroTop = heroEl.getBoundingClientRect().top;

      // Appear once visitor approaches or enters Step 02 Hero
      const inHomepage = heroTop <= window.innerHeight * 0.45;
      setVisible(inHomepage);

      // Transparent over hero -> dark translucent surface once scrolled past upper hero
      setSolidBg(heroTop <= -100);

      // Determine active nav anchor closest to the top of viewport regardless of DOM order
      let current = "explore-qtm";
      let bestTop = -Infinity;
      for (const link of HOMEPAGE_NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 200 && rect.top > bestTop) {
          bestTop = rect.top;
          current = link.id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isSubpage, subpageActiveId]);

  const scrollToSection = (id: string) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const performScroll = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const headerOffset = id === "explore-qtm" ? 0 : 72;
      const targetY = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      window.scrollTo({
        top: targetY,
        behavior: reduced ? "auto" : "smooth",
      });
    };

    if (wasMobileOpen) {
      window.setTimeout(performScroll, 80);
    } else {
      performScroll();
    }
  };

  return (
    <header
      aria-label="Primary Homepage Navigation"
      data-testid="homepage-navbar"
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      } ${
        solidBg || mobileOpen
          ? "border-b border-[#F3F0EA]/10 bg-[#08090B]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#08090B]/75 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-10">
        {/* Left: Official QTM Logo */}
        {isSubpage ? (
          <Link
            href="/#explore-qtm"
            data-testid="nav-logo-home"
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57]"
          >
            <Image
              src="/brand/logo.webp"
              alt="Quantum Terra Minerals"
              width={1194}
              height={307}
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>
        ) : (
          <a
            href="#explore-qtm"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("explore-qtm");
            }}
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57]"
          >
            <Image
              src="/brand/logo.webp"
              alt="Quantum Terra Minerals"
              width={1194}
              height={307}
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>
        )}

        {/* Center: Compact Editorial Navigation */}
        <nav aria-label="Homepage sections" className="hidden items-center gap-7 lg:flex">
          {HOMEPAGE_NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            const linkClass = `relative whitespace-nowrap font-sans text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
              isActive ? "text-[#C9A468]" : "text-[#F3F0EA]/85 hover:text-[#F3F0EA]"
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 left-0 h-px bg-[#C9A468] transition-all duration-300 ${
                  isActive ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            );

            if (item.id === "about") {
              return (
                <Link
                  key={item.id}
                  href="/about"
                  data-testid="nav-link-about"
                  className={linkClass}
                >
                  {item.label}
                  {underline}
                </Link>
              );
            }

            if (item.id === "minerals") {
              return (
                <Link
                  key={item.id}
                  href="/minerals"
                  data-testid="nav-link-minerals"
                  className={linkClass}
                >
                  {item.label}
                  {underline}
                </Link>
              );
            }

            if (item.id === "industries") {
              return (
                <Link
                  key={item.id}
                  href="/industries"
                  data-testid="nav-link-industries"
                  className={linkClass}
                >
                  {item.label}
                  {underline}
                </Link>
              );
            }

            if (isSubpage) {
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  data-testid={`nav-link-${item.id}`}
                  className={linkClass}
                >
                  {item.label}
                  {underline}
                </Link>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={linkClass}
              >
                {item.label}
                {underline}
              </a>
            );
          })}
        </nav>

        {/* Right: Request an Enquiry + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnquiry();
            }}
            data-testid="nav-request-enquiry"
            className="hidden border border-[#B08D57]/75 bg-[#B08D57]/12 px-5 py-2.5 font-sans text-[11px] font-semibold tracking-[0.2em] text-[#F3F0EA] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#C9A468] hover:bg-[#B08D57] hover:text-[#08090B] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B08D57] sm:inline-flex"
          >
            Request an Enquiry
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-[#8C8578]/35 bg-[#14161A]/80 text-[#F3F0EA] transition-colors hover:border-[#B08D57] lg:hidden"
          >
            <span
              className={`block h-[1px] w-4 bg-current transition-transform duration-300 ${
                mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1px] w-4 bg-current transition-transform duration-300 ${
                mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            data-testid="mobile-nav-drawer"
            className="overflow-hidden border-t border-[#F3F0EA]/10 bg-[#08090B]/98 backdrop-blur-lg lg:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              {HOMEPAGE_NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                const mobileLinkClass = `border-b border-[#14161A] py-3.5 font-sans text-xs tracking-[0.24em] uppercase transition-colors ${
                  isActive ? "text-[#C9A468]" : "text-[#F3F0EA]/85"
                }`;

                if (item.id === "about") {
                  return (
                    <Link
                      key={item.id}
                      href="/about"
                      data-testid="mobile-nav-link-about"
                      onClick={() => setMobileOpen(false)}
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </Link>
                  );
                }

                if (item.id === "minerals") {
                  return (
                    <Link
                      key={item.id}
                      href="/minerals"
                      data-testid="mobile-nav-link-minerals"
                      onClick={() => setMobileOpen(false)}
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </Link>
                  );
                }

                if (item.id === "industries") {
                  return (
                    <Link
                      key={item.id}
                      href="/industries"
                      data-testid="mobile-nav-link-industries"
                      onClick={() => setMobileOpen(false)}
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </Link>
                  );
                }

                if (isSubpage) {
                  return (
                    <Link
                      key={item.id}
                      href={`/${item.href}`}
                      data-testid={`mobile-nav-link-${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    data-testid={`mobile-nav-link-${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={mobileLinkClass}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry();
                  }}
                  className="w-full border border-[#B08D57] bg-[#B08D57] px-6 py-3.5 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase"
                >
                  Request an Enquiry
                </button>
                {onReplayIntro ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onReplayIntro();
                    }}
                    className="w-full border border-[#8C8578]/35 bg-[#14161A] px-6 py-3 font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                  >
                    ↺ Replay Cinematic Intro
                  </button>
                ) : (
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="w-full border border-[#8C8578]/35 bg-[#14161A] px-6 py-3 text-center font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                  >
                    ← Return to Cinematic Intro
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
