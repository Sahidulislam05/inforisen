interface GlowDividerProps {
  className?: string;
}

/** Decorative horizontal glow line between or inside sections. */
export function GlowDivider({ className = "" }: GlowDividerProps) {
  return <div className={`glow-divider ${className}`} aria-hidden="true" />;
}
