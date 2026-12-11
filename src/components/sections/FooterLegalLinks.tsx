"use client";

import { useEffect, useState } from "react";

type LegalDoc = "privacy" | "terms" | null;

/** Interactive Privacy Policy & Terms & Conditions triggers and modal for the Footer. */
export function FooterLegalLinks() {
  const [doc, setDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [doc]);

  return (
    <>
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setDoc("privacy")}
          className="transition-colors hover:text-primary-orange"
        >
          Privacy Policy
        </button>
        <button
          type="button"
          onClick={() => setDoc("terms")}
          className="transition-colors hover:text-primary-orange"
        >
          Terms &amp; Conditions
        </button>
      </div>

      {doc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close legal notice backdrop"
            onClick={() => setDoc(null)}
            className="fixed inset-0 cursor-default bg-black/80 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-[520px] rounded-2xl border border-[#8f542e]/65 bg-[#0e0b09] p-6 shadow-[0_24px_64px_rgba(254,101,17,0.2)] sm:p-8">
            <button
              type="button"
              aria-label="Close legal notice"
              onClick={() => setDoc(null)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-dark-body hover:border-primary-orange hover:text-white"
            >
              ✕
            </button>
            <h3
              id="legal-modal-title"
              className="font-inter text-lg font-semibold text-primary-orange sm:text-xl"
            >
              {doc === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-dark-body/90 sm:text-sm">
              {doc === "privacy"
                ? "Inforisen never requests your social media passwords or banking credentials. Only public profile or post links are used to fulfill orders, and all deposits are processed securely through Pay Station and EPS gateways."
                : "Owned and Operated by IT ORM (Trade License: TRAD/CHTG/001212/2025). Orders start within 1 minute for eligible services, and failed or partial orders are eligible for a balance refund within 12 hours."}
            </p>
            <button
              type="button"
              onClick={() => setDoc(null)}
              className="btn-primary mt-5 h-10 px-5 text-xs"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
