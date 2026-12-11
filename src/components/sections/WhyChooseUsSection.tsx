import { Container, SectionHeader } from "@/components/ui";

function FiveOrangeStars() {
  return (
    <div
      role="img"
      aria-label="5 out of 5 stars"
      className="flex items-center gap-1.5 text-primary-orange"
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.8-4.2 4.1 1 5.8L10 14.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

/** Why Users Choose Us? matching Figma Image 10 (bottom: Google, Trustpilot, Facebook cards). */
export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden py-16 lg:py-24"
    >
      {/* Top warm spotlight beams matching Image 10 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[380px] w-[960px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.28)_0%,rgba(143,84,46,0.12)_45%,transparent_75%)] blur-2xl"
      />

      <Container className="relative z-10 flex flex-col items-center gap-12">
        <SectionHeader badge="Why Choose Us" title="Why Users Choose Us?" />

        <div className="grid w-full max-w-[1020px] gap-6 md:grid-cols-3">
          {/* Google */}
          <div className="relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-[#8f542e]/45 bg-[#120f0d]/90 px-6 py-10 backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,138,61,0.12)_0%,transparent_45%,rgba(255,138,61,0.08)_100%)]"
            />
            <div className="relative z-10 flex items-center text-[32px] font-bold tracking-tight">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </div>

          {/* Trustpilot */}
          <div className="relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-[#8f542e]/45 bg-[#120f0d]/90 px-6 py-10 backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,138,61,0.14)_0%,transparent_55%,rgba(255,138,61,0.08)_100%)]"
            />
            <div className="relative z-10 flex items-center gap-2">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="#00B67A"
                aria-hidden="true"
              >
                <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7-5.4-4.7 7.1-.6L12 2z" />
              </svg>
              <span className="font-inter text-[26px] font-bold tracking-tight text-white">
                Trustpilot
              </span>
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </div>

          {/* Facebook */}
          <div className="relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-[#8f542e]/45 bg-[#120f0d]/90 px-6 py-10 backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(235deg,rgba(255,138,61,0.12)_0%,transparent_45%,rgba(255,138,61,0.08)_100%)]"
            />
            <div className="relative z-10 font-inter text-[30px] font-extrabold tracking-tight text-[#1877F2]">
              facebook
            </div>
            <div className="relative z-10">
              <FiveOrangeStars />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
