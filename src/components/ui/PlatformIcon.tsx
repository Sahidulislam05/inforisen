import type { ReactNode } from "react";

interface PlatformIconProps {
  children: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

/** Circular or rounded icon chip for social platforms and feature badges. */
export function PlatformIcon({
  children,
  label,
  active = false,
  onClick,
  className = "",
}: PlatformIconProps) {
  const base = `inline-flex items-center justify-center rounded-xl border transition-all ${
    active
      ? "border-primary-orange bg-primary-orange/15 text-white shadow-[0_0_20px_rgba(255,138,61,0.28)]"
      : "border-white/10 bg-white/[0.04] text-dark-body hover:border-primary-orange/50 hover:text-white"
  } ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={base}
      >
        {children}
      </button>
    );
  }
  return (
    <span role="img" aria-label={label} className={base}>
      {children}
    </span>
  );
}
