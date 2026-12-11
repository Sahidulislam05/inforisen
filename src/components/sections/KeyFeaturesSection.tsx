"use client";

import { useState } from "react";
import { Container, MediaImage, SectionHeader } from "@/components/ui";

const FEATURES = [
  {
    title: "API Integration",
    iconHash: "b208500410559cf2e06fedd4a08a50a540b8ad46",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    iconHash: "f1a95dd2feb99d88ed6ce2a18ba99cecbc73a4cc",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    iconHash: "5974df13b8163e9a349da9571ea69bddc6296072",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
] as const;

/** Key Features of Our SMM Panel matching Figma Images 6 & 11. */
export function KeyFeaturesSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="api" className="relative overflow-hidden py-16 lg:py-24">
      {/* Subtle right warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.22)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 flex flex-col items-center gap-12">
        <SectionHeader
          badge="Key Features"
          title={
            <>
              Key Features of{" "}
              <span className="text-primary-orange">Our SMM Panel</span>
            </>
          }
          subtitle="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
        />

        <div className="grid w-full max-w-[1040px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => (
            <button
              type="button"
              key={feat.title}
              onClick={() => setActiveIdx(idx)}
              className={`flex flex-col gap-5 rounded-2xl border bg-[#191614]/95 p-6 text-left transition-colors sm:p-7 ${
                activeIdx === idx
                  ? "border-[#8f542e]/85 shadow-[0_0_28px_rgba(254,101,17,0.12)]"
                  : "border-[#8f542e]/45 hover:border-[#8f542e]/75"
              } ${
                idx === FEATURES.length - 1
                  ? "md:col-span-2 md:mx-auto md:max-w-[500px] lg:col-span-1 lg:max-w-none"
                  : ""
              }`}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#8f542e]/55 bg-[#221d1a] p-2.5">
                <MediaImage
                  hash={feat.iconHash}
                  alt={feat.title}
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-primary-orange">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm leading-[1.65] text-dark-body/85">
                {feat.description}
              </p>
            </button>
          ))}
        </div>

        {/* Pagination < — > indicator matching Image 6 & 11 */}
        <div className="flex items-center gap-4 text-xs text-dark-body">
          <button
            type="button"
            aria-label="Previous feature"
            onClick={() =>
              setActiveIdx(
                (prev) => (prev - 1 + FEATURES.length) % FEATURES.length,
              )
            }
            className="text-white/70 hover:text-primary-orange transition-colors"
          >
            &lsaquo;
          </button>
          <span className="h-1 w-7 rounded-full bg-primary-orange" />
          <button
            type="button"
            aria-label="Next feature"
            onClick={() => setActiveIdx((prev) => (prev + 1) % FEATURES.length)}
            className="text-primary-orange hover:text-white transition-colors"
          >
            &rsaquo;
          </button>
        </div>
      </Container>
    </section>
  );
}
