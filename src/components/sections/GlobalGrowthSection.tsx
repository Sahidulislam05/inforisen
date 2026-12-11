import { ArrowUpRightIcon, Badge, Button, Container } from "@/components/ui";

/** #1 Global Growth Platform matching Figma Image 2. */
export function GlobalGrowthSection() {
  return (
    <section
      id="growth"
      className="relative overflow-hidden pt-14 pb-10 lg:pt-20 lg:pb-14"
    >
      {/* Subtle decorative orange 4-point sparkles */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-[52%] h-4 w-4 text-primary-orange/70"
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-[25%] h-7 w-7 text-primary-orange/55"
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
      </svg>

      <Container className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-3.5 lg:col-span-6">
          <Badge>Global Leader in SMM</Badge>
          <h2 className="font-inter text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.2] text-primary-orange">
            #1 Global Growth Platform™
          </h2>
          <p className="max-w-[520px] font-mono text-[clamp(1.15rem,1.75vw,1.5rem)] font-medium leading-[1.45] text-dark-white">
            Join us today, and let&apos;s take your social media expertise to
            the next level!
          </p>
        </div>

        <div className="flex flex-col items-start gap-5 lg:col-span-6 lg:pl-12">
          <p className="max-w-[490px] text-xs sm:text-sm leading-[1.7] text-dark-body/85">
            We started as a wholesale SMM panel built for resellers. We grew
            into a platform trusted by creators, agencies, and brands across 20+
            countries, with one dashboard, fast delivery, and pricing that
            actually leaves room for profit.
          </p>
          <Button variant="primary" size="md" href="#footer">
            <span>Get In Touch</span>
            <ArrowUpRightIcon />
          </Button>
        </div>
      </Container>
    </section>
  );
}
