import {
  Badge,
  Button,
  Container,
  LockIcon,
  MediaImage,
  SparklesOrnament,
} from "@/components/ui";

/** Affiliate & Child Panel section matching Figma Image 10 (top). */
export function AffiliateSection() {
  return (
    <section id="affiliate" className="relative overflow-hidden py-16 lg:py-24">
      {/* Subtle right warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.2)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <SparklesOrnament />
          <Badge>Affiliate &amp; Child Panel</Badge>
          <h2 className="font-inter text-[clamp(1.65rem,2.5vw,2.25rem)] font-medium leading-[1.2] text-white">
            Want To Earn Money With{" "}
            <span className="text-primary-orange">
              Affiliate
              <br className="hidden sm:inline" /> &amp; Child Panel In
              Bangladesh?
            </span>
          </h2>
          <p className="max-w-[540px] text-xs sm:text-sm leading-[1.7] text-dark-body/85">
            If you&apos;re interested in partnering with us and starting to earn
            through our Affiliate or Child Panel program, this is the perfect
            opportunity for you. We provide high profit margins, a private child
            panel setup, and a super easy earning system — even if you have no
            technical skills.
          </p>
          <p className="text-xs sm:text-sm font-medium text-dark-white/90">
            Contact Us Now &amp; Start Earning Instantly (Limited Offer).
          </p>
          <Button variant="primary" size="md" href="#signup" className="mt-2">
            <LockIcon className="h-4 w-4" />
            <span>Sign Up for Free</span>
          </Button>
        </div>

        {/* Right Character + Orange Square + Floating Widgets */}
        <div className="relative flex min-h-[300px] items-center justify-center lg:col-span-5 lg:min-h-[360px]">
          <div className="relative flex h-[280px] w-full max-w-[300px] items-end justify-center sm:h-[300px] sm:max-w-[360px]">
            {/* Orange rounded square backdrop */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 h-[210px] w-[210px] rounded-2xl bg-gradient-to-br from-[#ff8a3d] to-[#e65100] sm:h-[260px] sm:w-[260px]"
            />

            {/* Character */}
            <MediaImage
              hash="758cb86844ea4f1ac0c31c22556213375f79d71b"
              alt="Inforisen affiliate partner"
              width={260}
              height={320}
              className="relative z-10 h-[260px] w-auto object-contain sm:h-[290px]"
            />

            {/* Top-right network connection icon */}
            <MediaImage
              hash="b03c068c52c84bd4ce71393473acd208036a88cb"
              alt=""
              decorative
              width={110}
              height={110}
              className="pointer-events-none absolute top-2 right-0 z-20 w-20 drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)] sm:w-28"
            />

            {/* Bottom-left dark 3D control card */}
            <MediaImage
              hash="7db53d081d9e16dfbc1d5ff18817be768299a487"
              alt=""
              decorative
              width={120}
              height={120}
              className="pointer-events-none absolute -bottom-2 left-0 z-20 w-20 drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)] sm:w-28"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
