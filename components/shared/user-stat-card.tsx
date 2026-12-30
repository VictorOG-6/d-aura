"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface UserStatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  iconBg?: string;
  className?: string;
}

const UserStatCard = ({
  title,
  value,
  icon: Icon,
  iconBg = "bg-daura-cream",
  className,
}: UserStatCardProps) => {
  return (
    <div
      className={cn(
        "rounded-lg border border-daura-border bg-white p-4 shadow-sm",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-daura-muted uppercase tracking-wide">
            {title}
          </p>
          <p className="mt-1 text-lg font-semibold text-daura-charcoal md:text-xl">
            {value}
          </p>
        </div>
        <span
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full text-daura-burgundy",
            iconBg,
          )}
        >
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
};

export default UserStatCard;