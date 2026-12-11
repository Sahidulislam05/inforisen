import Image from "next/image";
import { ASSET_MANIFEST } from "@/lib/asset-manifest";

interface MediaImageProps {
  hash?: string;
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}

/** Renders an image from the Figma asset-manifest by hash or direct /media path. */
export function MediaImage({
  hash,
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  decorative = false,
}: MediaImageProps) {
  const entry = hash ? ASSET_MANIFEST[hash] : undefined;
  const resolvedSrc = src ?? entry?.src;
  if (!resolvedSrc) return null;

  const w = width ?? entry?.width ?? 100;
  const h = height ?? entry?.height ?? 100;

  return (
    <Image
      src={resolvedSrc}
      alt={decorative ? "" : alt}
      width={w}
      height={h}
      priority={priority}
      aria-hidden={decorative ? true : undefined}
      className={className}
    />
  );
}
