import {
  Badge,
  Button,
  Container,
  LockIcon,
  SparklesOrnament,
} from "@/components/ui";

/** The Story Behind Inforisen matching Figma Image 7. */
export function StorySection() {
  return (
    <section id="story" className="relative overflow-hidden py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-4 lg:col-span-6">
          <SparklesOrnament />
          <Badge>SMM Panel Services Provider</Badge>
          <h2 className="font-inter text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium leading-[1.2] text-white">
            The Story Behind{" "}
            <span className="text-primary-orange">Inforisen</span>
          </h2>

          <div className="mt-1 flex max-w-[520px] flex-col gap-3.5 text-xs sm:text-sm leading-[1.7] text-dark-body/85">
            <p>
              Inforisen started in 2020 after our founder experienced overpriced
              panels, frequent scams, slow delivery, and poor refunds firsthand.
              So we built what the market was missing.
            </p>
            <p>
              Today, a team of 10 runs the platform 24/7, delivering 2.4M+
              orders across 20+ countries, including the USA, UK, India,
              Thailand, Philippines, and Nigeria. We never ask for your password
              or bank details. Our Trade License is publicly listed, and every
              transaction runs through verified payment gateways.
            </p>
            <p className="text-dark-white/90">
              We exist because resellers, creators, and businesses deserve a
              panel they can actually trust.
            </p>
          </div>

          <Button variant="primary" size="md" href="#signup" className="mt-3">
            <LockIcon className="h-4 w-4" />
            <span>Sign Up for Free</span>
          </Button>
        </div>

        {/* Right Concentric Orange Bitcoin Emblem matching Image 7 */}
        <div className="relative flex min-h-[290px] items-center justify-center sm:min-h-[380px] lg:col-span-6 lg:min-h-[420px]">
          <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[400px] lg:w-[400px]">
            {/* Subtle grid behind rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 opacity-20 bg-[linear-gradient(to_right,rgba(255,138,61,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,138,61,0.25)_1px,transparent_1px)] [background-size:28px_28px] sm:inset-6"
            />

            {/* 4 concentric thin orange rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#8f542e]/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-[#8f542e]/45 sm:inset-6"
            />
            <div
              aria-hidden="true"
              className="absolute inset-9 rounded-full border border-[#8f542e]/55 sm:inset-12"
            />
            <div
              aria-hidden="true"
              className="absolute inset-14 rounded-full border border-[#8f542e]/65 sm:inset-[72px]"
            />

            {/* Hand-drawn curved arrows top-right and bottom-left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 48"
              fill="none"
              className="absolute top-3 right-0 h-8 w-11 text-primary-orange/80 sm:top-6 sm:h-10 sm:w-14"
            >
              <path
                d="M54 6C48 22 30 22 24 14C20 8 28 2 32 8C36 14 26 28 8 28M8 28L15 22M8 28L15 34"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 64 48"
              fill="none"
              className="absolute bottom-3 left-0 h-8 w-11 rotate-180 text-primary-orange/80 sm:bottom-6 sm:h-10 sm:w-14"
            >
              <path
                d="M54 6C48 22 30 22 24 14C20 8 28 2 32 8C36 14 26 28 8 28M8 28L15 22M8 28L15 34"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Center solid orange circle with white Bitcoin symbol */}
            <div className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-b from-[#ff8a3d] to-[#fe6511] shadow-[0_0_64px_rgba(254,101,17,0.45)] sm:h-52 sm:w-52">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="h-20 w-20 text-white sm:h-28 sm:w-28"
              >
                <path
                  d="M36.5 14v5.5M28.5 14v5.5M36.5 44.5V50M28.5 44.5V50M23 19.5h13.5c4.4 0 7.5 2.7 7.5 6.4 0 3.1-2.2 5.4-5.4 6 4 .6 6.8 3.2 6.8 6.8 0 4.2-3.5 7-8.4 7H23V19.5Zm0 12.2h12c2.5 0 4.2-1.4 4.2-3.6 0-2.2-1.7-3.6-4.2-3.6H23v7.2Zm0 10.2h13c2.9 0 4.8-1.5 4.8-3.9 0-2.4-1.9-3.9-4.8-3.9H23v7.8Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
