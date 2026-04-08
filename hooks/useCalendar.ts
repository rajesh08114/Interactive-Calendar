"use client";

import { useCallback, useMemo, useState } from "react";
import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isToday,
  isWeekend,
  startOfMonth,
  startOfWeek,
} from "date-fns";

import { HOLIDAYS } from "@/lib/holidays";
import { CalendarDay } from "@/types/calendar";

export function useCalendar() {
  const [viewDate, setViewDate] = useState(new Date());

  const days = useMemo((): CalendarDay[] => {
    const monthStart = startOfMonth(viewDate);
    const monthEnd = endOfMonth(viewDate);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

    return eachDayOfInterval({ start: gridStart, end: gridEnd }).map((date) => ({
      date,
      isCurrentMonth: date.getMonth() === viewDate.getMonth(),
      isToday: isToday(date),
      isWeekend: isWeekend(date),
      holiday: HOLIDAYS[format(date, "MM-dd")],
    }));
  }, [viewDate]);

  const prevMonth = useCallback(() => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1));
  }, []);

  const nextMonth = useCallback(() => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1));
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);

  return { viewDate, days, prevMonth, nextMonth, goToToday };
}
