import {
  ArrowUpRightIcon,
  Button,
  Container,
  StatCounter,
} from "@/components/ui";

const COUNTERS = [
  {
    label: "Total Active Users",
    value: "13,485",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm10 8v-1.2a3 3 0 0 0-2.2-2.9M16 4.2a3 3 0 0 1 0 5.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Total Services",
    value: "4,298",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    label: "Total Users",
    value: "13,590",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M17 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 18.5V20M11 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm8 8v-1.2a3 3 0 0 0-2-2.8M15.5 5.2a3 3 0 0 1 0 5.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="5"
          y="4"
          width="14"
          height="17"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9 4.5h6M9 10h6M9 14h6M9 18h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4 7.5L12 12l8-4.5M12 12v9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "Total Ticket",
    value: "10,561",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.5a1.5 1.5 0 0 0 0 3V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.5a1.5 1.5 0 0 0 0-3V8Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9 10h6M9 14h4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const;

/** Counter section matching Figma Image 2 (4 cards top row + 2 cards centered bottom row). */
export function CounterSection() {
  return (
    <section id="counter" className="relative overflow-hidden py-14 lg:py-20">
      {/* Side warm amber ambient glows matching Image 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 h-[380px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.34)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 h-[380px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,101,17,0.34)_0%,transparent_70%)] blur-3xl"
      />

      <Container className="relative z-10 flex flex-col items-center gap-8 sm:gap-10">
        <div className="grid w-full max-w-[1140px] grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center">
          {COUNTERS.map((item) => (
            <StatCounter
              key={item.label}
              icon={item.icon}
              label={item.label}
              value={item.value}
              className="px-3 py-5 sm:px-5 sm:py-7 lg:w-[calc(25%-15px)]"
            />
          ))}
        </div>

        <Button
          variant="primary"
          size="md"
          href="#services"
          className="min-w-[210px]"
        >
          <span>Starting Prices</span>
          <ArrowUpRightIcon />
        </Button>
      </Container>
    </section>
  );
}
