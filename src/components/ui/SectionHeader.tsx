import type { ReactNode } from "react";
import { Badge } from "./Badge";
import { SparklesOrnament } from "./Icons";

interface SectionHeaderProps {
  badge?: string;
  badgeIcon?: ReactNode;
  showSparkles?: boolean;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

/** Standard section heading block with optional sparkle ornament, pill badge, title, and subtitle. */
export function SectionHeader({
  badge,
  badgeIcon,
  showSparkles = true,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignCls =
    align === "center"
      ? "text-center items-center mx-auto"
      : "text-left items-start";
  return (
    <div
      className={`flex flex-col gap-3 max-w-[780px] ${alignCls} ${className}`}
    >
      {showSparkles ? <SparklesOrnament className="mb-0.5" /> : null}
      {badge ? <Badge icon={badgeIcon}>{badge}</Badge> : null}
      <h2 className="font-inter text-[clamp(1.65rem,2.6vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.01em] text-dark-white">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-[660px] text-xs sm:text-sm leading-[1.65] text-dark-body/80">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
