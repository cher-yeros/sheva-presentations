import type { IconType } from "react-icons";
import type { ReactNode } from "react";

interface IconCircleProps {
  icon?: IconType;
  children?: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "h-14 w-14 text-2xl",
  md: "h-[72px] w-[72px] text-3xl",
  lg: "h-24 w-24 text-4xl",
} as const;

export function IconCircle({
  icon: Icon,
  children,
  size = "md",
  className = "",
}: IconCircleProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gold-soft text-navy ${sizes[size]} ${className}`}
      aria-hidden={Icon || children ? true : undefined}
    >
      {Icon ? <Icon /> : children}
    </div>
  );
}
