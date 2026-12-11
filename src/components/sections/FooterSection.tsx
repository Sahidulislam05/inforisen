import { Container, MediaImage } from "@/components/ui";
import { SVG_MARKS } from "@/lib/asset-manifest";
import { FooterLegalLinks } from "./FooterLegalLinks";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "#services",
    iconHash: "08791c396bb1255b50c84a0db31acf5a2378faef",
  },
  {
    label: "Instagram",
    href: "#services",
    iconHash: "b81553169093a0106e17014a1876bc88e9126eea",
  },
  {
    label: "LinkedIn",
    href: "#services",
    iconHash: "f5230a12e7faedd81e3dc1c781a3dde7cdb2bef8",
  },
  {
    label: "X (Twitter)",
    href: "#services",
    iconHash: "06117788ca1a5c7e20686ac93645f6fec7015838",
  },
  {
    label: "TikTok",
    href: "#services",
    iconHash: "26df8d70839a069a7c635a6731d4291465a8ca44",
  },
  {
    label: "Telegram",
    href: "#services",
    iconHash: "2a9cb832610861116a0611b50f9dad15a319ff37",
  },
] as const;

const FOOTER_COLUMNS = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "#hero" },
      { label: "Services", href: "#services" },
      { label: "Sign Up", href: "#hero" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "API", href: "#api" },
      { label: "Payment Method", href: "#payment-methods" },
      { label: "Blog", href: "#blogs" },
      { label: "Tutorial Video", href: "#how-to-use" },
    ],
  },
  {
    heading: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#services" },
      { label: "Youtube SMM Channel", href: "#services" },
      { label: "TikTok SMM Channel", href: "#services" },
      { label: "X(Twitter) SMM Channel", href: "#services" },
      { label: "Telegram SMM Channel", href: "#services" },
      { label: "Spotify SMM Channel", href: "#services" },
    ],
  },
  {
    heading: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#countries" },
      { label: "SMM Panel UK", href: "#countries" },
      { label: "SMM Panel India", href: "#countries" },
      { label: "SMM Panel Indonesia", href: "#countries" },
      { label: "SMM Panel Thailand", href: "#countries" },
      { label: "SMM Panel Pakistan", href: "#countries" },
    ],
  },
] as const;

/** Footer-Dark section matching Figma layout with outlined wordmark, orange headings, 6 social icons, and bottom glassmorphic wordmark. */
export function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-black pt-16 pb-0 lg:pt-24"
    >
      {/* Warm bottom ambient flare + bright white-amber center burst matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] bg-[radial-gradient(ellipse_at_bottom,rgba(255,138,61,0.34)_0%,rgba(254,101,17,0.12)_42%,transparent_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(255,244,229,0.75)_0%,rgba(255,167,92,0.45)_38%,transparent_72%)] blur-2xl sm:w-[680px]"
      />

      <Container className="relative z-10 flex flex-col gap-10 lg:gap-12">
        {/* Top Brand + Social */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#8f542e]/45 pb-10 lg:flex-row lg:items-end">
          <div className="flex max-w-[400px] flex-col gap-3">
            <span className="font-inter text-3xl font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(194,132,88,0.85)] sm:text-[42px] sm:leading-none">
              Inforisen
            </span>
            <p className="text-xs leading-relaxed text-dark-body/85 sm:text-sm">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-medium text-primary-orange sm:text-sm">
              Follow Us On Social Media
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#8f542e]/55 bg-[#120d0a] p-2 transition-all hover:-translate-y-0.5 hover:border-primary-orange hover:bg-primary-orange/15"
                >
                  <MediaImage
                    hash={social.iconHash}
                    alt=""
                    decorative
                    width={22}
                    height={22}
                    className="h-full w-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Columns + Address */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-5 sm:col-span-1 sm:gap-6">
            <div>
              <h3 className="text-sm font-semibold text-primary-orange">
                Address
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-dark-body/90 sm:text-sm">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary-orange">
                Email
              </h3>
              <a
                href="mailto:info@dummy.com"
                className="mt-2 inline-block text-xs text-dark-body/90 transition-colors hover:text-primary-orange sm:text-sm"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3.5">
              <h3 className="text-sm font-semibold text-primary-orange">
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-dark-body/90 transition-colors hover:text-primary-orange sm:text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col justify-between gap-4 pt-4 text-xs text-dark-body/80 md:flex-row md:items-center">
          <p>
            © Copyright 2026 Inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>
          <FooterLegalLinks />
        </div>
      </Container>

      {/* Giant Outline SVG Wordmark with 6 Frosted Horizontal Glass Louver Strips */}
      <div className="relative z-10 mt-10 flex w-full justify-center overflow-hidden px-4 pt-2 pb-4 sm:mt-14 sm:pb-6">
        <MediaImage
          src={SVG_MARKS.inforisenWordmark}
          alt=""
          decorative
          width={1095}
          height={191}
          className="relative z-10 w-full max-w-[1095px] object-contain opacity-95 drop-shadow-[0_0_28px_rgba(255,138,61,0.3)]"
        />

        {/* 6 Glassmorphic horizontal louver bands over the lower portion of the wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[62%] flex-col"
        >
          {[
            "bg-white/[0.015] backdrop-blur-[1px]",
            "bg-white/[0.02] backdrop-blur-[1.5px]",
            "bg-white/[0.025] backdrop-blur-[2px]",
            "bg-black/20 backdrop-blur-[2.5px]",
            "bg-black/40 backdrop-blur-[3px]",
            "bg-gradient-to-b from-black/55 to-black/85 backdrop-blur-[4px]",
          ].map((bandClass, idx) => (
            <div
              key={bandClass}
              className={`flex-1 w-full border-t border-white/[0.12] ${
                idx === 5 ? "border-b border-white/[0.08]" : ""
              } ${bandClass}`}
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
