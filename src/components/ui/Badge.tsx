import type { ReactNode } from "react";

type BadgeVariant = "neutral" | "brand" | "highlight" | "success" | "excluded" | "dark";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-zinc-100 border-zinc-200 text-ink-secondary",
  brand: "bg-white border-zinc-200 text-ink-primary",
  highlight: "bg-[#FFF4EB] border-[#B34700]/35 text-pl-black",
  success: "bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]",
  excluded: "bg-[#FEF2F2] border-[#FECACA] text-pl-crimson",
  dark: "bg-white/[0.06] border-white/15 text-zinc-200",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide uppercase whitespace-nowrap ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
