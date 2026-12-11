import type { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

/** Dark card surface with Figma's warm gradient border and optional ambient glow. */
export function GradientCard({
  children,
  className = "",
  glow = false,
}: GradientCardProps) {
  return (
    <div
      className={`gradient-border relative overflow-hidden rounded-2xl bg-[#0b0908]/90 backdrop-blur-md ${
        glow ? "shadow-[0_0_50px_rgba(255,138,61,0.12)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
