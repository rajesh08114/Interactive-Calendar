"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface HolidayBadgeProps {
  label: string;
}

export function HolidayBadge({ label }: HolidayBadgeProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          aria-label={label}
          className="absolute bottom-0.5 left-1/2 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
        />
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={6} className="bg-ink text-paper">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
