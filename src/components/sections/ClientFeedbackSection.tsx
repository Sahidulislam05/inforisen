"use client";

import { useState } from "react";
import { Container, MediaImage, SectionHeader } from "@/components/ui";

const TESTIMONIALS = [
  {
    name: "Emily",
    role: "Social Media Influencer",
    avatarHash: "15d861844e791ea75213f393f4923de5e190366d",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarHash: "53f521963d52ef9f1b71e8fb4ab82a6f12b43c86",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    avatarHash: "4cf00580165433af14b41bbf0570afaebb451f59",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    avatarHash: "53f521963d52ef9f1b71e8fb4ab82a6f12b43c86",
    quote:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
] as const;

/** Client Feedback section matching Figma Image 11 (speech-bubble cards + gradient progress slider). */
export function ClientFeedbackSection() {
  const [activeSlide, setActiveSlide] = useState(1);

  return (
    <section id="feedback" className="relative overflow-hidden py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeader
          badge="Testimonial"
          title={
            <>
              Client feedback on our
              <br />
              <span className="text-primary-orange">
                Cheap SMM Panel Services
              </span>
            </>
          }
          subtitle="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
        />

        <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === activeSlide;
            return (
              <button
                key={`${item.name}-${idx}`}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className="flex flex-col gap-5 text-left focus-visible:outline-2 focus-visible:outline-primary-orange rounded-2xl"
              >
                {/* Speech Bubble Card */}
                <div
                  className={`relative w-full rounded-2xl border p-6 transition-all ${
                    isHighlighted
                      ? "border-[#8f542e]/75 bg-[#0e0c0b]"
                      : "border-white/[0.09] bg-[#090807] opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* 5-star pill */}
                  <div
                    role="img"
                    aria-label="5 out of 5 stars"
                    className="mb-4 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-white/90"
                  >
                    {["s1", "s2", "s3", "s4", "s5"].map((starKey) => (
                      <span key={starKey} aria-hidden="true">
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-xs leading-[1.7] text-dark-body/85">
                    {item.quote}
                  </p>

                  {/* Speech bubble pointer triangle */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2 left-6 h-4 w-4 rotate-45 border-r border-b ${
                      isHighlighted
                        ? "border-[#8f542e]/75 bg-[#0e0c0b]"
                        : "border-white/[0.09] bg-[#090807]"
                    }`}
                  />
                </div>

                {/* Author Row below bubble */}
                <div className="flex items-center gap-3 pl-3">
                  <MediaImage
                    hash={item.avatarHash}
                    alt={item.name}
                    width={48}
                    height={48}
                    className={`h-11 w-11 rounded-full object-cover border-2 ${
                      isHighlighted
                        ? "border-primary-orange"
                        : "border-white/20"
                    }`}
                  />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-primary-orange">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-dark-body/70">
                      {item.role}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Horizontal Progress Slider Bar matching Image 11 */}
        <div className="relative mt-2 flex w-full max-w-[920px] items-center">
          <div className="relative h-1 w-full rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#388379] via-[#d99b43] to-[#ff8a3d] transition-all duration-300"
              style={{
                width: `${((activeSlide + 1) / TESTIMONIALS.length) * 100}%`,
              }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-between">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={`step-${item.name}-${idx}`}
                type="button"
                aria-label={`Select testimonial ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className="flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-primary-orange"
              >
                <span
                  aria-hidden="true"
                  className={`block transition-all ${
                    activeSlide === idx
                      ? "h-3 w-3 scale-110 rounded-full border-2 border-primary-orange bg-[#1a1614] shadow-[0_0_10px_rgba(255,138,61,0.7)]"
                      : "h-2 w-1 bg-white/30 hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
