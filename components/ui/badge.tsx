import { cn } from "./cn";
import type { Badge as BadgeT } from "@/types/fabric";

const variants: Record<BadgeT["variant"], string> = {
  info: "bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-100",
  success: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
  warning: "bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
  danger: "bg-rose-100 text-rose-950 dark:bg-rose-950 dark:text-rose-100",
};

export function BadgePill({ badge }: { badge: BadgeT }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[badge.variant],
      )}
    >
      {badge.label}
    </span>
  );
}
