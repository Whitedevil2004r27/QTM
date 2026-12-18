"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HOMEPAGE_NAV_LINKS, QTM_CONTACT, QTM_LOCATIONS } from "@/data/qtm";

interface HomepageFooterProps {
  onReplayIntro?: () => void;
  mode?: "home" | "about" | "minerals" | "industries";
}

export function HomepageFooter({
  onReplayIntro,
  mode = "home",
}: HomepageFooterProps) {
  const isSubpage = mode !== "home";
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerOffset = id === "explore-qtm" ? 0 : 72;
    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - headerOffset
    );
    window.scrollTo({ top: targetY, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-[#F3F0EA]/10 bg-[#050608] py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Image
              src="/brand/logo.webp"
              alt="Quantum Terra Minerals"
              width={1194}
              height={307}
              className="h-9 w-auto object-contain"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#8C8578]">
              Empowering Industries Through Sustainable Mineral Excellence. Industrial and performance minerals sourced and processed in Gujarat, India since 1989.
            </p>
            {onReplayIntro ? (
              <button
                type="button"
                onClick={onReplayIntro}
                data-testid="footer-replay-intro"
                className="mt-6 inline-flex items-center gap-2 border border-[#8C8578]/35 bg-[#14161A]/75 px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-[#D8D3C9] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
              >
                ↺ REPLAY CINEMATIC INTRO
              </button>
            ) : (
              <Link
                href="/"
                data-testid="footer-return-intro"
                className="mt-6 inline-flex items-center gap-2 border border-[#8C8578]/35 bg-[#14161A]/75 px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-[#D8D3C9] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
              >
                ← RETURN TO CINEMATIC INTRO
              </Link>
            )}
          </div>

          {/* Section Navigation */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5">
              {HOMEPAGE_NAV_LINKS.map((item) => (
                <li key={item.id}>
                  {item.id === "about" ? (
                    <Link
                      href="/about"
                      className="text-sm text-[#B5AEA1] transition-colors hover:text-[#F3F0EA]"
                    >
                      {item.label}
                    </Link>
                  ) : item.id === "minerals" ? (
                    <Link
                      href="/minerals"
                      className="text-sm text-[#B5AEA1] transition-colors hover:text-[#F3F0EA]"
                    >
                      {item.label}
                    </Link>
                  ) : item.id === "industries" ? (
                    <Link
                      href="/industries"
                      className="text-sm text-[#B5AEA1] transition-colors hover:text-[#F3F0EA]"
                    >
                      {item.label}
                    </Link>
                  ) : isSubpage ? (
                    <Link
                      href={`/${item.href}`}
                      className="text-sm text-[#B5AEA1] transition-colors hover:text-[#F3F0EA]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="text-sm text-[#B5AEA1] transition-colors hover:text-[#F3F0EA]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contact */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#C9A468] uppercase">
              CORPORATE OFFICE
            </p>
            <address className="mt-4 space-y-1 not-italic text-sm leading-relaxed text-[#D8D3C9]">
              {QTM_LOCATIONS[0].addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-5 space-y-3 border-t border-[#F3F0EA]/10 pt-4">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                  EMAIL
                </span>
                <a
                  href={`mailto:${QTM_CONTACT.email}`}
                  data-testid="footer-email-link"
                  className="mt-1 inline-block py-0.5 font-mono text-xs text-[#F3F0EA] transition-colors hover:text-[#C9A468]"
                >
                  {QTM_CONTACT.email}
                </a>
              </div>
              <div>
                <span className="block font-mono text-[10px] tracking-[0.24em] text-[#8C8578] uppercase">
                  TELEPHONE
                </span>
                <a
                  href={QTM_CONTACT.phoneHref}
                  data-testid="footer-phone-link"
                  className="mt-1 inline-block py-0.5 font-mono text-xs text-[#D8D3C9] transition-colors hover:text-[#C9A468]"
                >
                  {QTM_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#F3F0EA]/10 pt-8 font-mono text-[11px] tracking-[0.2em] text-[#8C8578] uppercase sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} QUANTUM TERRA MINERALS™ · ALL RIGHTS RESERVED.</span>
          <span>SINCE 1989 | INDIA</span>
        </div>
      </div>
    </footer>
  );
}
