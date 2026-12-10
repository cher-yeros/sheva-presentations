interface ClientLogoProps {
  className?: string;
  /** Display height in px; width follows the logo aspect ratio */
  height?: number;
  /** Cap width so the mark doesn't stretch oddly in tight slots */
  maxWidth?: number;
}

export function ClientLogo({
  className = "",
  height = 72,
  maxWidth,
}: ClientLogoProps) {
  return (
    <img
      src="/brand/dmc-logo.png"
      alt="DMC Real Estate"
      style={{
        height,
        width: "auto",
        maxWidth: maxWidth ? `${maxWidth}px` : undefined,
      }}
      className={`block object-contain object-left ${className}`}
      draggable={false}
    />
  );
}
