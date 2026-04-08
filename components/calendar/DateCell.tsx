"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";

import { HolidayBadge } from "@/components/calendar/HolidayBadge";
import { cn } from "@/lib/utils";
import { CalendarDay, DateStatus } from "@/types/calendar";

interface DateCellProps {
  day: CalendarDay;
  status: DateStatus;
  isCurrentMonth: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const STATUS_STYLES: Record<DateStatus, string> = {
  default: "",
  start: "bg-ink text-paper font-semibold rounded-full",
  end: "bg-ink text-paper font-semibold rounded-full",
  inRange: "bg-rang text-ink rounded-none",
};

export function DateCell({
  day,
  status,
  isCurrentMonth,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: DateCellProps) {
  const dayNumber = format(day.date, "d");

  return (
    <motion.div className="relative flex justify-center" whileTap={{ scale: 0.96 }}>
      {status === "inRange" ? <div className="absolute inset-x-0 inset-y-1 bg-selected/18" /> : null}
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={cn(
          "relative z-10 flex h-9 w-9 select-none items-center justify-center rounded-full text-sm font-mono transition-all duration-150",
          !isCurrentMonth && "text-muted-foreground/70",
          day.isToday && status === "default" && "ring-2 ring-accent ring-offset-1 ring-offset-paper text-accent hover:ring-offset-0",
          day.isWeekend && status === "default" && "text-sunday",
          STATUS_STYLES[status] || "ring-1 ring-transparent hover:bg-white/40 dark:hover:bg-white/10 hover:backdrop-blur-md hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] hover:ring-white/60 dark:hover:ring-white/20"
        )}
      >
        {dayNumber}
        {day.holiday ? <HolidayBadge label={day.holiday} /> : null}
      </button>
    </motion.div>
  );
}
