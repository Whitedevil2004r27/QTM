"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QTM_CONTACT, QTM_INDUSTRIES, QTM_MINERALS } from "@/data/qtm";
import { QTM_INDUSTRIES_CATALOG } from "@/data/industries";

const ALL_INDUSTRY_OPTIONS: readonly string[] = Array.from(
  new Set([
    ...QTM_INDUSTRIES_CATALOG.map((i) => i.name),
    ...QTM_INDUSTRIES.map((i) => i.name),
  ])
);

interface EnquiryDrawerProps {
  open: boolean;
  initialMineral?: string;
  initialIndustry?: string;
  initialPurpose?: string;
  initialProductLine?: string;
  onClose: () => void;
}

export function EnquiryDrawer({
  open,
  initialMineral = "",
  initialIndustry = "",
  initialPurpose = "",
  initialProductLine = "",
  onClose,
}: EnquiryDrawerProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [mineral, setMineral] = useState(initialMineral);
  const [industry, setIndustry] = useState(initialIndustry);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMineral(initialMineral);
  }, [initialMineral, open]);

  useEffect(() => {
    setIndustry(initialIndustry);
  }, [initialIndustry, open]);

  useEffect(() => {
    if (!open) return;
    const purposeLower = initialPurpose.toLowerCase();
    if (initialProductLine) {
      setNotes(
        `Please share product specifications and availability details for ${initialProductLine}.`
      );
    } else if (purposeLower.includes("sample") && initialMineral) {
      setNotes(
        `Please connect with me regarding a mineral sample request for ${initialMineral}.`
      );
    } else if (purposeLower.includes("specification") && initialMineral) {
      setNotes(
        `Please share available product specifications for ${initialMineral}.`
      );
    } else if (purposeLower.includes("technical") && initialMineral) {
      setNotes(
        `Please connect me with QTM's technical team regarding ${initialMineral}.`
      );
    } else if (purposeLower.includes("specification")) {
      setNotes(
        "Please share product specifications and discuss suitable mineral options for our industrial requirement."
      );
    } else if (purposeLower.includes("technical") && initialIndustry) {
      setNotes(
        `Please connect me with QTM's technical team to discuss mineral options for the ${initialIndustry}.`
      );
    } else if (initialIndustry && !initialMineral) {
      setNotes(
        `Please connect with me to discuss industrial mineral requirements for the ${initialIndustry}.`
      );
    } else if (purposeLower.includes("technical")) {
      setNotes(
        "Please connect me with QTM's technical team to discuss our industrial mineral requirements."
      );
    }
  }, [open, initialPurpose, initialMineral, initialIndustry, initialProductLine]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const composed = useMemo(() => {
    const subjectParts = [initialPurpose || "Mineral Enquiry"];
    if (initialProductLine) subjectParts.push(initialProductLine);
    else if (mineral) subjectParts.push(mineral);
    else if (industry) subjectParts.push(industry);
    const subject = subjectParts.join(" — ");

    const lines = [
      "Hello Quantum Terra Minerals Team,",
      "",
      `Request Type: ${initialPurpose || "General Enquiry"}`,
      ...(initialProductLine ? [`Product Line: ${initialProductLine}`] : []),
      `Name: ${name || "(Not provided)"}`,
      `Company: ${company || "(Not provided)"}`,
      `Mineral Category: ${mineral || "General Mineral Portfolio"}`,
      `Industry Sector: ${industry || "General Industrial Application"}`,
      "",
      "Requirement Summary:",
      notes || "Please connect with me to discuss industrial mineral supply and specifications.",
    ];
    const body = lines.join("\n");
    const mailtoHref = `mailto:${QTM_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { subject, body, mailtoHref };
  }, [name, company, mineral, industry, notes, initialPurpose, initialProductLine]);

  const handleCopy = async () => {
    const text = `To: ${QTM_CONTACT.email}\nSubject: ${composed.subject}\n\n${composed.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request an Enquiry"
          data-testid="enquiry-drawer"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.button
            type="button"
            aria-label="Close enquiry drawer backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#08090B]/82 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#F3F0EA]/15 bg-[#0B0D11] p-7 sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F3F0EA]/10 pb-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.28em] text-[#C9A468] uppercase">
                  {initialPurpose ? initialPurpose.toUpperCase() : "DIRECT ENQUIRY COMPOSER"}
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-light text-[#F3F0EA]">
                  {initialProductLine || initialPurpose || "Request an Enquiry"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-testid="close-enquiry-drawer"
                aria-label="Close enquiry composer"
                className="border border-[#F3F0EA]/20 bg-[#14161A] px-3.5 py-2 font-mono text-xs tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
              >
                CLOSE ×
              </button>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                >
                  YOUR NAME
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-2 w-full border border-[#F3F0EA]/15 bg-[#14161A] px-4 py-3 text-sm text-[#F3F0EA] placeholder:text-[#8C8578]/70 focus:border-[#C9A468] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-company"
                  className="block font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                >
                  COMPANY / ORGANIZATION
                </label>
                <input
                  id="enquiry-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                  className="mt-2 w-full border border-[#F3F0EA]/15 bg-[#14161A] px-4 py-3 text-sm text-[#F3F0EA] placeholder:text-[#8C8578]/70 focus:border-[#C9A468] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-mineral"
                    className="block font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                  >
                    MINERAL CATEGORY
                  </label>
                  <select
                    id="enquiry-mineral"
                    value={mineral}
                    onChange={(e) => setMineral(e.target.value)}
                    className="mt-2 w-full border border-[#F3F0EA]/15 bg-[#14161A] px-3.5 py-3 text-sm text-[#F3F0EA] focus:border-[#C9A468] focus:outline-none"
                  >
                    <option value="">General Portfolio</option>
                    {QTM_MINERALS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-industry"
                    className="block font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                  >
                    INDUSTRY SECTOR
                  </label>
                  <select
                    id="enquiry-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-2 w-full border border-[#F3F0EA]/15 bg-[#14161A] px-3.5 py-3 text-sm text-[#F3F0EA] focus:border-[#C9A468] focus:outline-none"
                  >
                    <option value="">Select Industry</option>
                    {ALL_INDUSTRY_OPTIONS.map((industryName) => (
                      <option key={industryName} value={industryName}>
                        {industryName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block font-mono text-[11px] tracking-[0.22em] text-[#B5AEA1] uppercase"
                >
                  REQUIREMENT NOTES
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your application, mineral form, or supply destination..."
                  className="mt-2 w-full border border-[#F3F0EA]/15 bg-[#14161A] px-4 py-3 text-sm text-[#F3F0EA] placeholder:text-[#8C8578]/70 focus:border-[#C9A468] focus:outline-none"
                />
              </div>
            </div>

            {/* Honest Direct Contact Actions (Backend Form Submission Explicitly Marked Pending) */}
            <div className="mt-8 space-y-3 border-t border-[#F3F0EA]/10 pt-6">
              <div
                data-testid="enquiry-backend-notice"
                className="border border-[#B08D57]/30 bg-[#14161A]/75 px-4 py-3 font-mono text-[10px] leading-relaxed tracking-[0.14em] text-[#B5AEA1]"
              >
                <span className="block tracking-[0.2em] text-[#C9A468] uppercase">
                  DIRECT EMAIL ENQUIRY · SERVER FORM BACKEND PENDING INTEGRATION
                </span>
                <span className="mt-1 block">
                  No automated form submission is active yet. Use the direct email client link, copy the draft below, or call QTM directly.
                </span>
              </div>

              <a
                href={composed.mailtoHref}
                data-testid="enquiry-mailto-link"
                className="flex w-full items-center justify-center gap-3 border border-[#C9A468] bg-[#B08D57] px-6 py-4 font-sans text-xs font-semibold tracking-[0.22em] text-[#08090B] uppercase transition-colors hover:bg-[#C6A169]"
              >
                <span>OPEN IN EMAIL CLIENT ({QTM_CONTACT.email})</span>
                <span>→</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                data-testid="enquiry-copy-btn"
                className="w-full border border-[#F3F0EA]/20 bg-[#14161A] px-6 py-3.5 font-mono text-[11px] tracking-[0.2em] text-[#F3F0EA] uppercase transition-colors hover:border-[#C9A468] hover:text-[#C9A468]"
              >
                {copied ? "✓ COPIED ENQUIRY DRAFT TO CLIPBOARD" : "COPY ENQUIRY & EMAIL ADDRESS"}
              </button>

              <p className="pt-2 text-center font-mono text-[11px] tracking-[0.14em] text-[#8C8578]">
                Direct telephone:{" "}
                <a
                  href={QTM_CONTACT.phoneHref}
                  className="text-[#F3F0EA] underline decoration-[#B08D57] underline-offset-4 hover:text-[#C9A468]"
                >
                  {QTM_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
