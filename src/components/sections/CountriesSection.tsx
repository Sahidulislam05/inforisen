import { Container, MediaImage, SectionHeader } from "@/components/ui";

const COUNTRIES = [
  {
    title: "Best SMM Panel In the USA",
    side: "left" as const,
    description:
      "YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
  },
  {
    title: "Best SMM Panel in India",
    side: "right" as const,
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    title: "Best SMM Panel in Bangladesh",
    side: "left" as const,
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
  },
  {
    title: "Best SMM Panel in the UK",
    side: "right" as const,
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
  },
] as const;

const COUNTRY_FLAGS = [
  { hash: "dbd2f9bc11aeebed1218421ee6267ac4ee54bc37", label: "USA" },
  { hash: "57924062d1588b4cfc10be860ef7e0999739cfc2", label: "India" },
  { hash: "820de3f82a3a16ae6f12b3f64a20926d0a94289b", label: "Bangladesh" },
  { hash: "09922e6a0fcd0ad7ccf98ae41973d30e7e1bd48b", label: "UK" },
] as const;

/** Best SMM Panel Provider By Countries matching Figma Image 12 (alternating timeline + bottom flag box). */
export function CountriesSection() {
  return (
    <section id="countries" className="relative overflow-hidden py-16 lg:py-24">
      {/* Top-left and bottom-right warm radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.22)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.22)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 flex flex-col items-center gap-14">
        <SectionHeader
          badge="SMM Panel Provider"
          title={
            <>
              Best SMM Panel Provider{" "}
              <span className="text-primary-orange">By Countries</span>
            </>
          }
          subtitle="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions"
        />

        {/* Alternating Vertical Timeline */}
        <div className="relative w-full max-w-[960px]">
          {/* Mobile left vertical timeline rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-2.5 w-[2px] bg-gradient-to-b from-primary-orange via-[#388379] to-primary-orange md:hidden"
          />
          {/* Center vertical timeline line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 bottom-14 left-1/2 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-primary-orange via-[#388379] to-primary-orange md:block"
          />

          <div className="flex flex-col gap-6 md:gap-4">
            {COUNTRIES.map((country) => {
              const isLeft = country.side === "left";
              return (
                <div
                  key={country.title}
                  className="relative grid items-center pl-8 md:grid-cols-2 md:pl-0"
                >
                  {/* Mobile timeline dot */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-7 left-1 z-20 h-3.5 w-3.5 rounded-full bg-primary-orange shadow-[0_0_12px_rgba(255,138,61,0.8)] md:hidden"
                  />
                  {/* Timeline center dot & dotted connector on desktop */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-orange shadow-[0_0_14px_rgba(255,138,61,0.8)] md:block"
                  />

                  {/* Card wrapper */}
                  <div
                    className={`relative ${
                      isLeft
                        ? "md:col-start-1 md:pr-12"
                        : "md:col-start-2 md:pl-12"
                    }`}
                  >
                    {/* Dotted connector line to center dot */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 hidden w-12 border-t border-dotted border-white/40 md:block ${
                        isLeft ? "right-0" : "left-0"
                      }`}
                    />

                    {/* Outer glowing bracket frame */}
                    <div
                      className={`relative rounded-xl border border-[#8f542e]/45 bg-[#161311]/95 p-6 ${
                        isLeft
                          ? "md:border-r-2 md:border-r-[#fdf5a6]/60"
                          : "md:border-l-2 md:border-l-[#fdf5a6]/60"
                      }`}
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-primary-orange">
                        {country.title}
                      </h3>
                      <p className="mt-2 text-xs leading-[1.65] text-dark-body/85">
                        {country.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary Box with 4 Flags */}
        <div className="flex w-full max-w-[600px] flex-col items-center gap-4 rounded-2xl border border-white/10 bg-[#161311]/90 px-6 py-6 text-center">
          <p className="text-xs leading-[1.65] text-dark-body/85">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the{" "}
            <span className="font-medium text-primary-orange">
              UK, USA, India, and Bangladesh.
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {COUNTRY_FLAGS.map((flag) => (
              <MediaImage
                key={flag.label}
                hash={flag.hash}
                alt={`${flag.label} flag`}
                width={64}
                height={40}
                className="h-8 w-12 rounded object-cover border border-white/15 sm:h-9 sm:w-14"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
