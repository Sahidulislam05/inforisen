"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  Badge,
  Button,
  Container,
  MediaImage,
  SparklesOrnament,
} from "@/components/ui";

const FAQS = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account is 100% safe. We never ask for your social media password or private credentials — only the public post or profile link is required to deliver your order.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders start within 1 minute of placement. Each service lists its estimated start time and delivery speed upfront before you order.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes, refill-eligible services include automatic or one-click dashboard refills within the stated refill window so your numbers stay stable.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Yes. If an order fails, delivers partially, or encounters a payment issue, your balance is credited back within 12 hours after submitting a ticket.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed spreads large orders out over smaller intervals so your follower, like, or view growth looks natural and organic.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Services start at $0.01/1K with a minimum order of 100 units, allowing you to test any service on a minimal budget.",
  },
] as const;

/** FAQ section matching Figma Image 13. */
export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-16 lg:py-24">
      {/* Background image matching Image 13 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
      >
        <MediaImage
          hash="3b400dc60b5809e1050faf7199bb9a66dc115ae3"
          alt=""
          decorative
          className="h-full w-full object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/75 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
      </div>

      <Container className="relative z-10 grid items-start gap-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-4 lg:col-span-5">
          <SparklesOrnament />
          <Badge>Frequently Asked Question</Badge>
          <h2 className="font-inter text-[clamp(1.65rem,2.5vw,2.25rem)] font-medium leading-[1.2] text-white">
            <span className="text-primary-orange">Most Asked Questions</span>
            <br />
            On Our SMM Panel
          </h2>
          <p className="max-w-[340px] text-xs sm:text-sm leading-[1.7] text-dark-body/85">
            See our replies to some of the most asked questions about SMM
            panels.
          </p>
          <Button variant="primary" size="md" href="#footer" className="mt-2">
            <span>Contact Us</span>
            <ArrowUpRightIcon />
          </Button>
        </div>

        <div className="flex flex-col lg:col-span-7">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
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
                    setOpenIdx((prev) => (prev === idx ? -1 : idx))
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
