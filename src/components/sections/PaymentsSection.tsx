import { Container, MediaImage } from "@/components/ui";
import { SVG_MARKS } from "@/lib/asset-manifest";

const PAYSTATION_MARKS = [
  { label: "Visa", src: SVG_MARKS.visa, isSvg: true },
  { label: "Mastercard", src: SVG_MARKS.mastercard, isSvg: true },
  { label: "American Express", src: SVG_MARKS.amex, isSvg: true },
  { label: "UnionPay", src: SVG_MARKS.unionpay, isSvg: true },
  { label: "bKash", src: SVG_MARKS.bkash, isSvg: true },
  { label: "Nagad", src: SVG_MARKS.nagad, isSvg: true },
  {
    label: "Rocket",
    hash: "0978bfeec974a651150cc4ff3b18225a255d2eb6",
    isSvg: false,
  },
  {
    label: "Upay",
    hash: "238d4244d7ae205f7737f0f05d74e3a07e530fa9",
    isSvg: false,
  },
  {
    label: "OK Wallet",
    hash: "407b5a44fe953b9f00218b762ce7d3acb0d163e3",
    isSvg: false,
  },
  {
    label: "Tap",
    hash: "588df7477bf90600be09acc7d0e2a324b35eb5bc",
    isSvg: false,
  },
  {
    label: "Islamic Wallet",
    hash: "86c08f757c90d717e76cea0f4f9f4e3bd7f0d85d",
    isSvg: false,
  },
  {
    label: "CellFin",
    hash: "1556dd117fafe6f6b65c1389019a4a12087a0089",
    isSvg: false,
  },
  {
    label: "MTB",
    hash: "3e00ceb1c166d349635d418984ff14c9b9700373",
    isSvg: false,
  },
  {
    label: "CityTouch",
    hash: "0b0b193f8227e72d419a296571836a0e78c918fc",
    isSvg: false,
  },
  {
    label: "Dmoney",
    hash: "709fe1b81587915b402d1e21602bfaeb43baa9c4",
    isSvg: false,
  },
  {
    label: "MCash",
    hash: "4d75b996018dea2821e994690cd617269f1450b8",
    isSvg: false,
  },
] as const;

const EPS_MARKS = [
  { label: "Visa", src: SVG_MARKS.visa, isSvg: true },
  { label: "Mastercard", src: SVG_MARKS.mastercard, isSvg: true },
  { label: "American Express", src: SVG_MARKS.amex, isSvg: true },
  {
    label: "DBL Nexus",
    hash: "22a5808a3ac41488cab7b6707c93c71d4afd3a9f",
    isSvg: false,
  },
  { label: "UnionPay", src: SVG_MARKS.unionpay, isSvg: true },
  {
    label: "Rocket",
    hash: "0978bfeec974a651150cc4ff3b18225a255d2eb6",
    isSvg: false,
  },
  {
    label: "OK Wallet",
    hash: "407b5a44fe953b9f00218b762ce7d3acb0d163e3",
    isSvg: false,
  },
  { label: "bKash", src: SVG_MARKS.bkash, isSvg: true },
  {
    label: "Tap",
    hash: "588df7477bf90600be09acc7d0e2a324b35eb5bc",
    isSvg: false,
  },
  {
    label: "MeghnaPay",
    hash: "e3532d98ca50c364237045456f6d186ef8b68138",
    isSvg: false,
  },
  { label: "Nagad", src: SVG_MARKS.nagad, isSvg: true },
  {
    label: "MCash",
    hash: "4d75b996018dea2821e994690cd617269f1450b8",
    isSvg: false,
  },
  {
    label: "Upay",
    hash: "238d4244d7ae205f7737f0f05d74e3a07e530fa9",
    isSvg: false,
  },
  {
    label: "CellFin",
    hash: "1556dd117fafe6f6b65c1389019a4a12087a0089",
    isSvg: false,
  },
] as const;

/** Payments section matching Figma Image 14 (Pay Station 2x8 + EPS 2x7 bordered boxes). */
export function PaymentsSection() {
  return (
    <section id="payments" className="relative py-16 lg:py-24">
      <Container className="flex flex-col items-center gap-16">
        {/* Pay Station */}
        <div className="relative w-full max-w-[1040px] rounded-2xl border border-[#8f542e]/65 bg-[#090706] p-6 pt-10 sm:p-8 sm:pt-10">
          <div className="absolute -top-6 left-6 flex items-center gap-2.5 bg-black px-3 sm:left-8">
            <MediaImage
              hash="a65cc503acef43e90c01dd26489a4c9d742f8beb"
              alt="Verified by Pay Station"
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {PAYSTATION_MARKS.map((item) => (
              <div
                key={`ps-${item.label}`}
                className="flex h-16 items-center justify-center rounded-lg border border-[#8f542e]/40 bg-[#140d09] p-2.5"
              >
                {item.isSvg ? (
                  <MediaImage
                    src={item.src}
                    alt={item.label}
                    width={72}
                    height={32}
                    className="max-h-8 w-auto object-contain"
                  />
                ) : (
                  <MediaImage
                    hash={item.hash}
                    alt={item.label}
                    width={72}
                    height={36}
                    className="max-h-9 w-auto object-contain"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* EPS */}
        <div className="relative w-full max-w-[1040px] rounded-2xl border border-[#8f542e]/65 bg-[#090706] p-6 pt-10 sm:p-8 sm:pt-10">
          <div className="absolute -top-5 left-4 flex items-center gap-2.5 bg-black px-2.5 sm:-top-6 sm:left-8 sm:gap-3 sm:px-3">
            <span className="text-base font-bold text-[#388379] sm:text-lg">
              Pay With
            </span>
            <MediaImage
              hash="99b20de0cca71f26a3409f8f1817701b9bdeaaa4"
              alt="EPS Payment Gateway"
              width={140}
              height={64}
              className="h-7 w-auto object-contain sm:h-9"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {EPS_MARKS.map((item) => (
              <div
                key={`eps-${item.label}`}
                className="flex h-16 items-center justify-center rounded-lg border border-[#8f542e]/40 bg-[#140d09] p-2.5"
              >
                {item.isSvg ? (
                  <MediaImage
                    src={item.src}
                    alt={item.label}
                    width={72}
                    height={32}
                    className="max-h-8 w-auto object-contain"
                  />
                ) : (
                  <MediaImage
                    hash={item.hash}
                    alt={item.label}
                    width={72}
                    height={36}
                    className="max-h-9 w-auto object-contain"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
