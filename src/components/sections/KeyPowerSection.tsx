import {
  ArrowUpRightIcon,
  Button,
  Container,
  MediaImage,
  SectionHeader,
} from "@/components/ui";

const ADVANTAGES = [
  {
    title: "High-Quality Engagements",
    iconHash: "75a55d7110725f23fc20cd21eedcfc5ec14a95d6",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    title: "Wide Range of Services",
    iconHash: "b03c068c52c84bd4ce71393473acd208036a88cb",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    title: "User-Friendly Dashboard",
    iconHash: "d4b3a73af300f08b2548fcbf5cde149bc436d2fe",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    iconHash: "d000e36e1d395d3eb0687e22d679495f2bac82b8",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    title: "10+ methods Payment Systems",
    iconHash: "5a8f297e1d59dfa091a279ddb47616c24cf3638b",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    title: "Orders start in 1 minute",
    iconHash: "75a55d7110725f23fc20cd21eedcfc5ec14a95d6",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    iconHash: "882a627ec3448be122e14568093d0b8d02e711f8",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    title: "Refund Opportunity",
    iconHash: "17f5a73c9d1238adaee52519857995f5c692619a",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    title: "Country-Specific Services",
    iconHash: "304e55e288ede6719986d73750dad0d8aa82105f",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
] as const;

/** The key Power — 9 advantages grid matching Figma Image 8. */
export function KeyPowerSection() {
  return (
    <section id="key-power" className="relative overflow-hidden py-16 lg:py-24">
      {/* Strong warm amber radial glow behind center of 3x3 grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[720px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.32)_0%,rgba(143,84,46,0.14)_45%,transparent_72%)] blur-3xl"
      />

      <Container className="relative z-10 flex flex-col items-center gap-12">
        <SectionHeader
          badge="The key Power"
          title={
            <>
              Advantages of Using{" "}
              <span className="text-primary-orange">
                Our Top SMM Panels Services
              </span>
            </>
          }
          subtitle="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        />

        <div className="grid w-full max-w-[1040px] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const isAlt = idx % 2 === 1;
            const isLastOdd = idx === ADVANTAGES.length - 1;
            return (
              <div
                key={item.title}
                className={`flex flex-col gap-3.5 rounded-xl border border-[#8f542e]/40 p-6 backdrop-blur-sm ${
                  isAlt
                    ? "bg-gradient-to-b from-[#2a170b]/90 to-[#0c0806]/95"
                    : "bg-gradient-to-b from-[#0c0907]/95 to-[#28160b]/90"
                } ${
                  isLastOdd
                    ? "md:col-span-2 md:mx-auto md:max-w-[calc(50%-10px)] lg:col-span-1 lg:max-w-none"
                    : ""
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#191513] p-2">
                  <MediaImage
                    hash={item.iconHash}
                    alt={item.title}
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-primary-orange">
                  {item.title}
                </h3>
                <p className="text-xs leading-[1.65] text-dark-body/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <Button
          variant="primary"
          size="md"
          href="#services"
          className="min-w-[140px]"
        >
          <span>Buy Now</span>
          <ArrowUpRightIcon />
        </Button>
      </Container>
    </section>
  );
}
