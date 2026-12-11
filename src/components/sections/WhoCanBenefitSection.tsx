"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  Badge,
  Button,
  Container,
  SparklesOrnament,
} from "@/components/ui";

const BENEFICIARIES = [
  {
    question: "Digital Marketing Agencies",
    answer:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    question: "E-commerce & Local Businesses",
    answer:
      "Build instant social proof on product launches, Facebook pages, and Instagram storefronts so shoppers trust your brand and convert faster.",
  },
  {
    question: "Influencers & Content Creators",
    answer:
      "Kickstart new reels, YouTube videos, and TikTok posts within 1 minute to trigger organic algorithmic discovery without overspending.",
  },
  {
    question: "Musicians & Artists",
    answer:
      "Grow Spotify streams, SoundCloud plays, and YouTube Music visibility across targeted regions with natural drip-feed pacing.",
  },
  {
    question: "Startups & New Brands",
    answer:
      "Establish credibility from day one with balanced follower, like, and engagement packages starting at just $0.01/1K.",
  },
  {
    question: "Non-Profits & Event Organisers",
    answer:
      "Amplify awareness campaigns, livestreams, and community events across 20+ countries on a predictable budget.",
  },
] as const;

/** Who Can Benefit From Our SMM Services? matching Figma Image 9. */
export function WhoCanBenefitSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="who-can-benefit"
      className="relative overflow-hidden py-16 lg:py-24"
    >
      {/* Wavy contour background lines matching Image 9 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M-40 ${80 + i * 24} C 280 ${20 + i * 18}, 520 ${280 + i * 16}, 880 ${160 + i * 20} C 1140 ${70 + i * 16}, 1320 ${190 + i * 14}, 1500 ${110 + i * 18}`}
            stroke="#8f542e"
            strokeWidth="1"
          />
        ))}
      </svg>

      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-4 lg:col-span-5">
          <SparklesOrnament />
          <Badge>Who can benefit</Badge>
          <h2 className="font-inter text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium leading-[1.2] text-white">
            <span className="text-primary-orange">Who Can Benefit</span> From
            <br />
            Our SMM Services?
          </h2>
          <p className="max-w-[380px] text-xs sm:text-sm leading-[1.7] text-dark-body/85">
            From solo creators to large agencies, our panel serves anyone who
            needs faster, more reliable social media growth at a price that
            makes sense for their budget.
          </p>
          <Button variant="primary" size="md" href="#signup" className="mt-2">
            <span>Don&apos;t Wait</span>
            <ArrowUpRightIcon />
          </Button>
        </div>

        <div className="flex flex-col lg:col-span-7">
          {BENEFICIARIES.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={
                  isOpen
                    ? "rounded-xl bg-gradient-to-b from-[#f05d12] to-[#d94a06] p-6 text-white shadow-[0_12px_36px_rgba(240,93,18,0.28)]"
                    : "border-b border-[#8f542e]/40"
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? -1 : idx))
                  }
                  className={`flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-primary-orange ${
                    isOpen ? "pb-3" : "px-2 py-4"
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded text-sm font-bold ${
                      isOpen
                        ? "bg-white text-[#e8560c]"
                        : "bg-gradient-to-b from-[#ff8a3d] to-[#fe6511] text-white"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <p className="text-xs sm:text-sm leading-[1.65] text-white/95">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
