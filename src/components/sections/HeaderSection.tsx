"use client";

import { useEffect, useState } from "react";
import { Container, LockIcon, MediaImage } from "@/components/ui";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#api" },
  { label: "About Us", href: "#growth" },
  { label: "Contact Us", href: "#footer" },
  { label: "Blog", href: "#blogs" },
] as const;

/** Fixed/sticky 88px top navigation bar with responsive mobile drawer. */
export function HeaderSection() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.documentElement.dataset.accent = compactMode ? "subtle" : "vivid";
  }, [compactMode]);

  return (
    <header className="sticky top-0 z-50 h-[72px] w-full border-b border-white/[0.08] bg-black/80 backdrop-blur-xl lg:h-[88px]">
      <Container className="flex h-full items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          className="font-inter text-[24px] font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-primary-orange"
        >
          Inforisen
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-normal text-dark-body transition-colors hover:text-primary-orange focus-visible:outline-2 focus-visible:outline-primary-orange"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action Group */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="#signup"
            className="inline-flex items-center gap-2 text-sm font-medium text-dark-white transition-colors hover:text-primary-orange"
          >
            <LockIcon className="h-4 w-4 text-dark-body" />
            <span>Sign Up</span>
          </a>

          {/* Theme / Accent Pill Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={compactMode}
            aria-label="Toggle accent mode"
            onClick={() => setCompactMode((prev) => !prev)}
            className="relative h-8 w-[62px] overflow-hidden rounded-full border border-white/15 bg-white/[0.06] transition-colors focus-visible:outline-2 focus-visible:outline-primary-orange"
          >
            <MediaImage
              hash="d81ee89acf088298dc5e436e61cda6579e698da0"
              alt=""
              decorative
              width={62}
              height={32}
              className="h-full w-full object-cover opacity-80"
            />
            <span
              className={`absolute top-0.5 h-7 w-7 overflow-hidden rounded-full transition-transform duration-200 ${
                compactMode ? "left-0.5" : "left-[31px]"
              }`}
            >
              <MediaImage
                hash="dcbf212adcd1bd5d73686dfd55cf7f356894e789"
                alt=""
                decorative
                width={28}
                height={28}
                className="h-full w-full object-cover"
              />
            </span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white lg:hidden"
        >
          {mobileOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </Container>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="absolute inset-x-0 top-[72px] border-b border-white/10 bg-black/95 px-4 py-6 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.85)] sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-base font-medium text-dark-body transition-colors hover:bg-white/[0.04] hover:text-primary-orange"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                const trigger = document.createElement("a");
                trigger.href = "#signup";
                document.body.appendChild(trigger);
                trigger.click();
                trigger.remove();
              }}
              className="btn-primary mt-2 h-11 w-full justify-center text-sm"
            >
              <LockIcon className="h-4 w-4" />
              <span>Sign Up</span>
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
