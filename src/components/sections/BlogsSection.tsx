"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRightIcon,
  Button,
  Container,
  MediaImage,
  SectionHeader,
} from "@/components/ui";

const BLOG_POSTS = [
  {
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    fullText:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is an online platform that enables creators, resellers, and agencies to purchase high-retention followers, likes, views, and engagement across 12+ platforms from a single wholesale dashboard starting at $0.01/1K.",
    imageHash: "a10cc74a90ac26d1de7c70d7f47d09f4797217f4",
  },
  {
    badge: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from Inforisen",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    fullText:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence in Thailand and globally, gain more followers, likes, views, and comments, Inforisen delivers orders starting within 1 minute with automatic drip-feed pacing and verified international payment gateways.",
    imageHash: "c1899c75cc22b68e626de30cc7f001f434c6700d",
  },
  {
    badge: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    fullText:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! With instant bKash, Nagad, Rocket, and Upay deposits through Pay Station and EPS, Bangladeshi creators and businesses can scale page likes, post reactions, and live stream views in under 60 seconds.",
    imageHash: "044b3784ff4fad0e55d81ce83ef26f3e71f63ccf",
  },
] as const;

/** Our Blogs section matching Figma Image 15 with interactive article reader modal. */
export function BlogsSection() {
  const [selectedPostIdx, setSelectedPostIdx] = useState<number | null>(null);
  const selectedPost =
    selectedPostIdx !== null ? BLOG_POSTS[selectedPostIdx] : null;

  useEffect(() => {
    if (selectedPostIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPostIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPostIdx]);

  return (
    <section id="blogs" className="relative py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeader
          badge="Our Blogs"
          title={
            <>
              Recently Posted <span className="text-primary-orange">Blog</span>
            </>
          }
          subtitle="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
        />

        <div className="grid w-full max-w-[1040px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <article
              key={post.title}
              className={`flex flex-col ${
                idx === BLOG_POSTS.length - 1
                  ? "md:col-span-2 md:mx-auto md:max-w-[calc(50%-12px)] lg:col-span-1 lg:max-w-none"
                  : ""
              }`}
            >
              <div className="relative h-52 w-full overflow-hidden rounded-2xl">
                <MediaImage
                  hash={post.imageHash}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#e8560c] shadow-md">
                  {post.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-medium text-primary-orange">
                    {post.date}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold leading-snug text-white">
                    {post.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-dark-body/75">
                    {post.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPostIdx(idx)}
                  className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-primary-orange transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-primary-orange"
                >
                  <span>Read More</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setSelectedPostIdx(0)}
        >
          <span>View Our All Blog Post</span>
          <ArrowUpRightIcon />
        </Button>
      </Container>

      {selectedPost ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close article backdrop"
            onClick={() => setSelectedPostIdx(null)}
            className="fixed inset-0 cursor-default bg-black/80 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-[600px] overflow-hidden rounded-2xl border border-[#8f542e]/65 bg-[#0e0b09] shadow-[0_24px_64px_rgba(254,101,17,0.22)]">
            <button
              type="button"
              aria-label="Close article"
              onClick={() => setSelectedPostIdx(null)}
              className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/70 text-white transition-colors hover:border-primary-orange"
            >
              ✕
            </button>
            <div className="h-52 w-full overflow-hidden sm:h-64">
              <MediaImage
                hash={selectedPost.imageHash}
                alt={selectedPost.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-3 p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-primary-orange/15 px-3 py-0.5 font-medium text-primary-orange">
                  {selectedPost.badge}
                </span>
                <span className="text-dark-body/75">{selectedPost.date}</span>
              </div>
              <h3
                id="blog-modal-title"
                className="font-inter text-lg font-semibold text-white sm:text-xl"
              >
                {selectedPost.title}
              </h3>
              <p className="text-xs leading-relaxed text-dark-body/90 sm:text-sm">
                {selectedPost.fullText}
              </p>
              <div className="mt-2 flex items-center justify-between pt-2">
                <Button variant="primary" size="sm" href="#signup">
                  <span>Get Started</span>
                  <ArrowUpRightIcon />
                </Button>
                <button
                  type="button"
                  onClick={() => setSelectedPostIdx(null)}
                  className="text-xs font-medium text-dark-body hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
