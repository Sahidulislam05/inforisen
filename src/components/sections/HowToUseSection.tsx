import {
  ArrowUpRightIcon,
  Button,
  Container,
  LockIcon,
  MediaImage,
  SectionHeader,
} from "@/components/ui";

const STEPS = [
  {
    roman: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: "Sign Up Now",
    href: "#signup",
    isLock: true,
  },
  {
    roman: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: "Check Payment Methods",
    href: "#payment-methods",
    isLock: false,
  },
  {
    roman: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: "Check Our Service",
    href: "#services",
    isLock: false,
  },
  {
    roman: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: "Sign Up Now",
    href: "#signup",
    isLock: false,
  },
  {
    roman: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: "Sign Up Now",
    href: "#signup",
    isLock: false,
  },
] as const;

/** How to Use Our SMM Panel matching Figma Image 4 (2-column grid with Roman badges & dotted globe). */
export function HowToUseSection() {
  return (
    <section
      id="how-to-use"
      className="relative overflow-hidden py-16 lg:py-24"
    >
      {/* Subtle amber-tinted dotted globe behind cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
      >
        <MediaImage
          hash="361b44d477baf1612c37d60e664df039edc61602"
          alt=""
          decorative
          className="w-[540px] max-w-full sepia hue-rotate-[-20deg] saturate-200"
        />
      </div>

      <Container className="relative z-10 flex flex-col items-center gap-12">
        <SectionHeader
          showSparkles={false}
          badge="How does SMM Panel Work?"
          title={
            <>
              Want To Start Placing Orders On Our Panel?{" "}
              <br className="hidden sm:inline" />
              <span className="text-primary-orange">
                Follow These Easy Steps.
              </span>
            </>
          }
        />

        <div className="grid w-full max-w-[940px] grid-cols-1 gap-6 pl-2 sm:pl-0 md:grid-cols-2">
          {STEPS.map((item, idx) => {
            const isActive = idx === 0;
            const isLastOdd = idx === STEPS.length - 1;
            return (
              <div
                key={item.roman}
                className={`relative rounded-xl border bg-[#161311]/95 p-6 pl-8 transition-all duration-200 ${
                  isActive
                    ? "border-[#8f542e]/80 shadow-[0_0_32px_rgba(254,101,17,0.12)]"
                    : "border-white/[0.1] hover:border-[#8f542e]/50"
                } ${isLastOdd ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)]" : ""}`}
              >
                {/* Subtle cross/plus grid texture inside card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-35 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:18px_18px]"
                />

                {/* Roman numeral orange square badge on left edge */}
                <span
                  aria-hidden="true"
                  className="absolute -left-2.5 top-6 z-10 flex h-6 w-6 items-center justify-center rounded bg-gradient-to-b from-[#ff8a3d] to-[#fe6511] text-[11px] font-bold text-white shadow-[0_0_12px_rgba(254,101,17,0.5)]"
                >
                  {item.roman}
                </span>

                <div className="relative z-10 flex h-full flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-dark-body/80">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <Button
                      variant={isActive ? "primary" : "ghost"}
                      size="sm"
                      href={item.href}
                      className="px-4 text-xs"
                    >
                      {item.isLock ? (
                        <LockIcon className="h-3.5 w-3.5" />
                      ) : null}
                      <span>{item.cta}</span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Button
          variant="primary"
          size="md"
          href="#signup"
          className="min-w-[160px]"
        >
          <span>Get Started</span>
          <ArrowUpRightIcon />
        </Button>
      </Container>
    </section>
  );
}
