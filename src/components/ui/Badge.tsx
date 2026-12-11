import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

/** Pill eyebrow badge matching Figma's gradient-bordered dark pill. */
export function Badge({ children, icon, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#8f542e]/55 bg-[#150f0c]/90 px-4 py-1 text-[11px] sm:text-xs font-medium tracking-wide text-[#d48b58] backdrop-blur-sm ${className}`}
    >
      {icon ? (
        <span className="shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
