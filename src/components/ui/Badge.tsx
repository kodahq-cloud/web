import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "slate" | "blue" | "emerald" | "amber" | "rose" | "indigo";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  slate: "bg-slate-100 text-slate-700 ring-slate-200/80",
  blue: "bg-blue-50 text-blue-700 ring-blue-200/70",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  amber: "bg-amber-50 text-amber-700 ring-amber-200/70",
  rose: "bg-rose-50 text-rose-700 ring-rose-200/70",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200/70",
};

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "blue", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-micro font-semibold ring-1 ring-inset",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
