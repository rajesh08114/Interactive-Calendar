"use client";

import { AnimatePresence, motion } from "framer-motion";
import { format, isSameMonth } from "date-fns";
import { useRef } from "react";

import { DateCell } from "@/components/calendar/DateCell";
import { WeekHeader } from "@/components/calendar/WeekHeader";
import { CalendarDay, DateStatus } from "@/types/calendar";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface DateGridProps {
  days: CalendarDay[];
  viewDate: Date;
  getDateStatus: (date: Date) => DateStatus;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

export function DateGrid({ days, viewDate, getDateStatus, onDateClick, onDateHover }: DateGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const monthKey = format(viewDate, "yyyy-MM");

  return (
    <section className="flex-1 p-4 md:p-6">
      <WeekHeader days={WEEK_DAYS} />
      <AnimatePresence mode="wait">
        <motion.div
          key={monthKey}
          ref={gridRef}
          className="mt-2 grid grid-cols-7 gap-y-1"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {days.map((day) => (
            <DateCell
              key={day.date.toISOString()}
              day={day}
              status={getDateStatus(day.date)}
              isCurrentMonth={isSameMonth(day.date, viewDate)}
              onClick={() => onDateClick(day.date)}
              onMouseEnter={() => onDateHover(day.date)}
              onMouseLeave={() => onDateHover(null)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
