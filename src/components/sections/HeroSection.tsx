import {
  Badge,
  Button,
  Container,
  LockIcon,
  MediaImage,
} from "@/components/ui";

const FLOATING_SOCIALS = [
  { hash: "af2a24d874376aea4512c9f19ff08d426696b244", label: "Facebook" },
  { hash: "36efb20a23d7339668b6601992a80fb720ae409f", label: "Instagram" },
  { hash: "05824d1de0d45f7e5fab310cd3783183ca70e63f", label: "LinkedIn" },
  { hash: "19d1d0d9070371792a9b696df0a13ae47be4a2c2", label: "Spotify" },
  { hash: "7669fe372147a8c006582ab50a2645213f224ad1", label: "Telegram" },
  { hash: "e181f35e79fffed38835dabdd32fc6f658ab465c", label: "TikTok" },
] as const;

/** Hero Section matching Figma Image 1 with centered dotted globe, split copy, 3D character, and bottom-right social dock. */
export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:min-h-[760px] lg:pt-16 lg:pb-20"
    >
      {/* Centered dotted globe & warm orange halo arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 flex justify-center"
      >
        <div className="relative h-[680px] w-[960px] max-w-none">
          <div className="absolute inset-x-12 top-6 h-[520px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.38)_0%,rgba(254,101,17,0.12)_42%,transparent_72%)] blur-xl" />
          <div className="absolute inset-x-20 top-14 h-[620px] rounded-full border-t-[18px] border-[#ff8a3d]/25" />
          <MediaImage
            hash="361b44d477baf1612c37d60e664df039edc61602"
            alt=""
            decorative
            priority
            className="relative z-10 mx-auto mt-16 w-[740px] max-w-full opacity-75 mix-blend-screen"
          />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent z-20" />
        </div>
      </div>

      <Container className="relative z-30 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Hero Copy */}
        <div className="flex flex-col items-start gap-5 lg:col-span-6">
          <Badge>World&apos;s #1 SMM PANEL</Badge>

          <h1 className="font-display italic text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.15] tracking-[-0.01em] text-white">
            World&apos;s Best and <br className="hidden sm:inline" />
            <span className="text-primary-orange">Cheapest SMM Panel</span>{" "}
            <br className="hidden sm:inline" />
            Services Provider
          </h1>

          <div className="flex max-w-[490px] flex-col gap-2 text-sm sm:text-[15px] font-normal leading-[1.6] text-dark-body">
            <p>
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at $0.01/1K. Orders begin in 1 minute.
            </p>
            <p className="text-dark-white/90">
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </p>
          </div>

          <div className="mt-2 flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              href="#signin"
              className="w-full sm:w-auto sm:min-w-[172px]"
            >
              <LockIcon className="h-4 w-4" />
              <span>Sign in</span>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              href="#signup"
              className="w-full sm:w-auto sm:min-w-[184px]"
            >
              Create An Account
            </Button>
          </div>
        </div>

        {/* Right Hero 3D Composition */}
        <div className="relative flex min-h-[380px] items-end justify-center sm:min-h-[440px] lg:col-span-6 lg:min-h-[560px]">
          <div className="relative flex w-full max-w-[560px] items-end justify-center pb-14">
            {/* Glowing orange planet sphere behind character */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 right-4 h-[230px] w-[230px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff9248_0%,#d94e14_55%,#4a1604_90%,transparent_100%)] opacity-85 blur-[1px] sm:right-6 sm:h-[340px] sm:w-[340px]"
            />

            {/* White analytics card on left of character */}
            <MediaImage
              hash="295968e413986c3259c72276aebdca6076cea18e"
              alt=""
              decorative
              priority
              className="pointer-events-none absolute bottom-16 left-0 z-10 w-[140px] -rotate-12 drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)] sm:bottom-14 sm:w-[220px]"
            />

            {/* Character */}
            <MediaImage
              hash="758cb86844ea4f1ac0c31c22556213375f79d71b"
              alt="Inforisen SMM panel dashboard mascot"
              priority
              className="relative z-20 mx-auto w-[220px] object-contain sm:w-[330px]"
            />

            {/* Foreground 3D orange bar graph with upward arrow */}
            <MediaImage
              hash="7fcac1fa601f13a4b5dde6eae059b089894bb0d5"
              alt="3D social media growth analytics"
              priority
              className="pointer-events-none absolute right-0 bottom-14 z-30 w-[165px] drop-shadow-[0_24px_48px_rgba(255,138,61,0.3)] sm:bottom-12 sm:w-[280px]"
            />

            {/* Bottom-right Inforisen Social Dock */}
            <div className="absolute inset-x-0 bottom-0 z-40 flex flex-col items-center gap-2.5 sm:inset-x-8">
              <span className="font-inter text-lg font-bold tracking-tight text-white drop-shadow">
                Inforisen
              </span>
              <div className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#1a1614]/85 px-3 py-2.5 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.65)] sm:gap-3.5 sm:px-6 sm:py-3">
                {FLOATING_SOCIALS.map((item) => (
                  <div
                    key={item.label}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-transform hover:-translate-y-1 sm:h-12 sm:w-12"
                  >
                    <MediaImage
                      hash={item.hash}
                      alt={item.label}
                      width={48}
                      height={48}
                      priority
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
