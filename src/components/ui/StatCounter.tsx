import type { ReactNode } from "react";

interface StatCounterProps {
  icon?: ReactNode;
  value: string;
  label: string;
  sublabel?: string;
  className?: string;
}

/** Metric counter card used in the Counter section matching Figma Image 2. */
export function StatCounter({
  icon,
  value,
  label,
  sublabel,
  className = "",
}: StatCounterProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.1] bg-[#1a1715]/95 px-5 py-7 text-center backdrop-blur-sm ${className}`}
    >
      {/* Bottom-left and bottom-right warm amber corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 h-20 w-24 rounded-full bg-[#fe6511]/30 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-6 h-20 w-24 rounded-full bg-[#fe6511]/30 blur-xl"
      />

      {icon ? (
        <div
          aria-hidden="true"
          className="relative z-10 mb-3 text-primary-orange"
        >
          {icon}
        </div>
      ) : null}

      <div className="relative z-10 text-xs font-medium text-dark-body/90">
        {label}
      </div>

      <div className="relative z-10 mt-1.5 font-inter text-[clamp(1.4rem,2vw,1.85rem)] font-bold leading-none tracking-tight text-primary-orange">
        {value}
      </div>

      {sublabel ? (
        <div className="relative z-10 mt-1 text-xs text-dark-body/70">
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}
