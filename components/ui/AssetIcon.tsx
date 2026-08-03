type AssetIconProps = {
  src: string;
  alt: string;
  className?: string;
  size?: number;
};

/** Renders a CommunityDragon / remote icon, or falls back to emoji text. */
export function AssetIcon({
  src,
  alt,
  className = "",
  size = 16,
}: AssetIconProps) {
  const isUrl = src.startsWith("http://") || src.startsWith("https://");

  if (!isUrl) {
    return (
      <span className={className} style={{ fontSize: size }} aria-hidden>
        {src}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`object-contain shrink-0 ${className}`}
      loading="lazy"
      decoding="async"
    />
  );
}
