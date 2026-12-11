"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  Button,
  Container,
  MediaImage,
  SectionHeader,
} from "@/components/ui";

const PLATFORMS = [
  {
    id: "facebook",
    label: "Facebook",
    iconHash: "08791c396bb1255b50c84a0db31acf5a2378faef",
    title: "Best SMM Panel for Facebook",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    cta: "Our Facebook Service",
  },
  {
    id: "instagram",
    label: "Instagram",
    iconHash: "b81553169093a0106e17014a1876bc88e9126eea",
    title: "Best SMM Panel for Instagram",
    description:
      "Grow your Instagram presence with high-retention followers, reel views, story views, and targeted likes starting at $0.01/1K with instant start and drip-feed delivery.",
    cta: "Our Instagram Service",
  },
  {
    id: "youtube",
    label: "YouTube",
    iconHash: "3f9579151170c3f5569b87f9b86976c34b09f5b3",
    title: "Best SMM Panel for YouTube",
    description:
      "Boost YouTube watch hours, subscribers, and high-retention views safely to unlock monetization milestones and improve search visibility.",
    cta: "Our YouTube Service",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    iconHash: "f5230a12e7faedd81e3dc1c781a3dde7cdb2bef8",
    title: "Best SMM Panel for LinkedIn",
    description:
      "Strengthen your B2B authority with LinkedIn company followers, post engagements, and connection growth tailored for agencies and founders.",
    cta: "Our LinkedIn Service",
  },
  {
    id: "twitter",
    label: "X (Twitter)",
    iconHash: "06117788ca1a5c7e20686ac93645f6fec7015838",
    title: "Best SMM Panel for X (Twitter)",
    description:
      "Amplify tweets, impressions, reposts, and followers across X with fast automated delivery and transparent per-1K wholesale pricing.",
    cta: "Our X (Twitter) Service",
  },
  {
    id: "tiktok",
    label: "TikTok",
    iconHash: "26df8d70839a069a7c635a6731d4291465a8ca44",
    title: "Best SMM Panel for TikTok",
    description:
      "Scale viral short-form reach on TikTok with instant video views, likes, shares, and live stream viewers built for creators and brands.",
    cta: "Our TikTok Service",
  },
  {
    id: "telegram",
    label: "Telegram",
    iconHash: "2a9cb832610861116a0611b50f9dad15a319ff37",
    title: "Best SMM Panel for Telegram",
    description:
      "Grow active Telegram channels and groups with fast member additions, post views, and emoji reactions.",
    cta: "Our Telegram Service",
  },
  {
    id: "spotify",
    label: "Spotify",
    iconHash: "b3708da3e401427e554eefb6fd65a3f8a22c3820",
    title: "Best SMM Panel for Spotify",
    description:
      "Increase Spotify track plays, monthly listeners, and playlist followers to help artists gain algorithmic traction.",
    cta: "Our Spotify Service",
  },
  {
    id: "soundcloud",
    label: "Sound Cloud",
    iconHash: "c6853580d50c77bbe04da0a9dc13e7c8f6cc1e42",
    title: "Best SMM Panel for Sound Cloud",
    description:
      "Boost SoundCloud plays, reposts, likes, and followers with natural drip-feed pacing.",
    cta: "Our Sound Cloud Service",
  },
  {
    id: "threads",
    label: "Threads",
    iconHash: "1dcd5d6884ae20ce03b071f00ae26e38bd461afd",
    title: "Best SMM Panel for Threads",
    description:
      "Build early momentum on Meta Threads with fast followers, likes, and repost engagement.",
    cta: "Our Threads Service",
  },
  {
    id: "discord",
    label: "Discord",
    iconHash: "559f1401f22cab638fb67c5c438e1f575ff209ff",
    title: "Best SMM Panel for Discord",
    description:
      "Grow your Discord community with online and offline server members and server boosts.",
    cta: "Our Discord Service",
  },
  {
    id: "traffic",
    label: "Traffic",
    iconHash: "06cb5c671c89f9a84190faa7d1fed9de3981d61e",
    title: "Best SMM Panel for Traffic",
    description:
      "Drive geo-targeted website traffic from 20+ countries with customizable referrers and session pacing.",
    cta: "Our Traffic Service",
  },
  {
    id: "shopee",
    label: "Shopee",
    iconHash: "22f6ccde70e5593df04a9f142941146ad49a41fe",
    title: "Best SMM Panel for Shopee",
    description:
      "Increase Shopee store followers and product likes to boost marketplace trust and conversion rates.",
    cta: "Our Shopee Service",
  },
] as const;

/** SMM Panel Services section (1920x1205 frame) with 13 interactive platform tabs. */
export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>("facebook");
  const active = PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];

  return (
    <section id="services" className="relative overflow-hidden py-16 lg:py-24">
      <Container className="relative z-10 flex flex-col items-center gap-10">
        <SectionHeader
          badge="SMM Panel Services"
          title={
            <>
              Our Affordable{" "}
              <span className="text-primary-orange">SMM Panel Services</span>{" "}
              for Your Brand Success
            </>
          }
          subtitle="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
        />

        {/* Platform Tabs (2 balanced rows on desktop: 6 top, 7 bottom) */}
        <div
          role="tablist"
          aria-label="SMM Platforms"
          className="no-scrollbar flex w-full max-w-[1020px] snap-x snap-mandatory items-center gap-2.5 overflow-x-auto pb-2 sm:gap-3 lg:flex-wrap lg:justify-center lg:overflow-visible"
        >
          {PLATFORMS.map((platform) => {
            const isSelected = platform.id === active.id;
            return (
              <button
                key={platform.id}
                id={`tab-${platform.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="service-spotlight-panel"
                onClick={() => setActiveId(platform.id)}
                className={`inline-flex shrink-0 snap-start items-center gap-2.5 rounded-lg px-4 py-2.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-primary-orange sm:px-5 sm:text-sm ${
                  isSelected
                    ? "btn-primary"
                    : "border border-[#8f542e]/45 bg-[#0c0a09] text-dark-body hover:border-primary-orange/60 hover:text-white"
                }`}
              >
                <MediaImage
                  hash={platform.iconHash}
                  alt=""
                  decorative
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 object-contain"
                />
                <span>{platform.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Platform Spotlight Card */}
        <div
          id="service-spotlight-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="w-full max-w-[1020px] rounded-2xl border border-[#8f542e]/45 bg-[#0e0c0b]/95 p-6 sm:p-10 lg:px-12 lg:py-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Visual Left */}
            <div className="relative mx-auto flex min-h-[260px] w-full max-w-[320px] items-center justify-center sm:min-h-[320px] sm:max-w-[380px] lg:col-span-5 lg:min-h-[340px] lg:max-w-none">
              {/* Orange rounded square backdrop */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 h-[180px] w-[180px] rounded-2xl bg-gradient-to-br from-[#ff8a3d] to-[#fe6511] sm:h-[220px] sm:w-[220px]"
              />
              <MediaImage
                hash="b9d7e014a4db54222ca1b74ca90a43ab264f3480"
                alt="Social media marketing illustration"
                className="relative z-10 w-[185px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] sm:w-[250px]"
              />
              {/* Top-left heart */}
              <MediaImage
                hash="94db19f0575738aa60453dc9090d2223aeafa955"
                alt=""
                decorative
                className="pointer-events-none absolute top-4 left-2 z-20 w-16 -rotate-12 sm:w-24"
              />
              {/* Top-right 3D Facebook circle */}
              <MediaImage
                hash="0ced8efa9ebd1c00520fe56b56dad3bb589e1de8"
                alt=""
                decorative
                className="pointer-events-none absolute top-2 right-0 z-20 w-20 sm:w-28"
              />
              {/* Bottom-left target */}
              <MediaImage
                hash="66261928277afd2708da26107cd62cf733d3cd98"
                alt=""
                decorative
                className="pointer-events-none absolute bottom-0 left-0 z-20 w-20 sm:w-28"
              />
              {/* Bottom-right rocket */}
              <MediaImage
                hash="0d596eb50959af92dae45faa69b7c09902a21f38"
                alt=""
                decorative
                className="pointer-events-none absolute right-2 bottom-0 z-20 w-16 sm:w-24"
              />
            </div>

            {/* Copy Right */}
            <div className="flex flex-col items-start gap-4 lg:col-span-7">
              <h3 className="text-xl sm:text-2xl font-semibold text-primary-orange">
                {active.title}
              </h3>
              <p className="text-xs sm:text-sm leading-[1.7] text-dark-body/90">
                {active.description}
              </p>
              <Button variant="primary" size="md" href="#hero" className="mt-2">
                <span>{active.cta}</span>
                <ArrowUpRightIcon />
              </Button>
            </div>
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          href="#how-to-use"
          className="min-w-[230px]"
        >
          <span>View More Services &amp; Prices</span>
          <ArrowUpRightIcon />
        </Button>
      </Container>
    </section>
  );
}
