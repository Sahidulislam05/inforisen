import {
  ArrowUpRightIcon,
  Button,
  Container,
  MediaImage,
  SectionHeader,
} from "@/components/ui";
import { SVG_MARKS } from "@/lib/asset-manifest";

const ORBITAL_MARKS = [
  {
    label: "American Express",
    src: SVG_MARKS.amex,
    isSvg: true,
    pos: "top-[10%] left-[19%] sm:left-[22%]",
  },
  {
    label: "Mastercard",
    src: SVG_MARKS.mastercard,
    isSvg: true,
    pos: "top-[10%] right-[19%] sm:right-[22%]",
  },
  {
    label: "DBL Nexus",
    hash: "22a5808a3ac41488cab7b6707c93c71d4afd3a9f",
    isSvg: false,
    pos: "top-[28%] left-1/2 -translate-x-1/2",
  },
  {
    label: "bKash",
    src: SVG_MARKS.bkash,
    isSvg: true,
    pos: "top-[52%] left-[26%] sm:left-[30%]",
  },
  {
    label: "Nagad",
    src: SVG_MARKS.nagad,
    isSvg: true,
    pos: "top-[52%] right-[26%] sm:right-[30%]",
  },
  {
    label: "Visa",
    src: SVG_MARKS.visa,
    isSvg: true,
    pos: "bottom-[8%] left-[7%] sm:left-[10%]",
  },
  {
    label: "UnionPay",
    src: SVG_MARKS.unionpay,
    isSvg: true,
    pos: "bottom-[2%] left-1/2 -translate-x-1/2",
  },
  {
    label: "Upay",
    hash: "238d4244d7ae205f7737f0f05d74e3a07e530fa9",
    isSvg: false,
    pos: "bottom-[8%] right-[7%] sm:right-[10%]",
  },
] as const;

/** Payment Methods section matching Figma Image 5 (centered copy + 3 concentric orbital rings). */
export function PaymentMethodsSection() {
  return (
    <section
      id="payment-methods"
      className="relative overflow-hidden py-16 lg:py-24"
    >
      <Container className="flex flex-col items-center gap-8">
        <SectionHeader
          badge="Payment Methods"
          title={
            <>
              <span className="text-primary-orange">
                10+ Payment Methods Available
              </span>
              <br />
              For International User and Local Users
            </>
          }
          subtitle="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
        />

        <Button variant="primary" size="md" href="#signup">
          <span>Create An Account</span>
          <ArrowUpRightIcon />
        </Button>

        {/* Concentric Elliptical Rings with Floating White Payment Medallions */}
        <div className="relative mt-4 h-[250px] w-full max-w-[820px] sm:h-[360px]">
          {/* Outer ring */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-4 top-6 rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(143,84,46,0.16)_0%,rgba(20,14,10,0.65)_55%,transparent_100%)]"
          />
          {/* Middle ring */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[10%] bottom-[16%] top-[4%] rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.12)_0%,rgba(20,14,10,0.5)_65%,transparent_100%)]"
          />
          {/* Inner ring */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[22%] bottom-[38%] top-[2%] rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.16)_0%,transparent_75%)]"
          />

          {/* Subtle white orbital dots */}
          <span
            aria-hidden="true"
            className="absolute top-[46%] left-[12%] h-1.5 w-1.5 rounded-full bg-white/80"
          />
          <span
            aria-hidden="true"
            className="absolute top-[46%] right-[12%] h-1.5 w-1.5 rounded-full bg-white/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[18%] left-[25%] h-1.5 w-1.5 rounded-full bg-white/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[18%] right-[25%] h-1.5 w-1.5 rounded-full bg-white/80"
          />
          <span
            aria-hidden="true"
            className="absolute top-[60%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/80"
          />

          {/* 8 White Circular Medallions */}
          {ORBITAL_MARKS.map((mark) => (
            <div
              key={mark.label}
              title={mark.label}
              className={`absolute ${mark.pos} flex h-10 w-10 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_0_24px_rgba(255,255,255,0.28)] transition-transform hover:scale-110 sm:h-14 sm:w-14 sm:p-2.5`}
            >
              {mark.isSvg ? (
                <MediaImage
                  src={mark.src}
                  alt={mark.label}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              ) : (
                <MediaImage
                  hash={mark.hash}
                  alt={mark.label}
                  width={40}
                  height={40}
                  className="h-full w-full rounded-full object-contain"
                />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
