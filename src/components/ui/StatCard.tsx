import type { ReactNode } from "react";

interface StatCardProps {
  value: ReactNode;
  label: string;
  variant?: "dark" | "light" | "accent";
  className?: string;
}

export function StatCard({
  value,
  label,
  variant = "light",
  className = "",
}: StatCardProps) {
  const styles = {
    dark: "border-transparent bg-navy text-white",
    light: "border-border bg-panel text-navy",
    accent: "border-transparent bg-navy text-white",
  }[variant];

  const valueColor = {
    dark: "text-gold",
    light: "text-navy",
    accent: "text-gold",
  }[variant];

  const labelColor = {
    dark: "text-white/55",
    light: "text-muted",
    accent: "text-white/55",
  }[variant];

  return (
    <div className={`rounded-card border px-8 py-7 ${styles} ${className}`}>
      <div
        className={`text-6xl font-bold tabular-nums tracking-tight ${valueColor}`}
      >
        {value}
      </div>
      <div
        className={`mt-3 text-[22px] font-medium uppercase tracking-eyebrow ${labelColor}`}
      >
        {label}
      </div>
    </div>
  );
}
