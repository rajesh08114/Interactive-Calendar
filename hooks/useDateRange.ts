"use client";

import { useCallback, useState } from "react";
import { isBefore, isSameDay, isWithinInterval } from "date-fns";

import { DateRange, DateStatus, SelectionState } from "@/types/calendar";

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [state, setState] = useState<SelectionState>("idle");
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const handleDateClick = useCallback(
    (date: Date) => {
      if (state === "idle" || state === "selected") {
        setRange({ start: date, end: null });
        setState("selecting");
        return;
      }

      if (state === "selecting") {
        if (!range.start) {
          setRange({ start: date, end: null });
          return;
        }

        if (isBefore(date, range.start)) {
          setRange({ start: date, end: range.start });
        } else {
          setRange({ start: range.start, end: date });
        }

        setState("selected");
      }
    },
    [range.start, state]
  );

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setState("idle");
    setHoverDate(null);
  }, []);

  const getDateStatus = useCallback(
    (date: Date): DateStatus => {
      const start = range.start;
      const effectiveEnd = state === "selecting" ? hoverDate : range.end;

      if (!start) {
        return "default";
      }

      if (isSameDay(date, start)) {
        return "start";
      }

      if (effectiveEnd && isSameDay(date, effectiveEnd)) {
        return "end";
      }

      if (effectiveEnd) {
        const [from, to] = isBefore(start, effectiveEnd)
          ? [start, effectiveEnd]
          : [effectiveEnd, start];

        if (isWithinInterval(date, { start: from, end: to })) {
          return "inRange";
        }
      }

      return "default";
    },
    [hoverDate, range.end, range.start, state]
  );

  return { range, state, hoverDate, setHoverDate, handleDateClick, clearRange, getDateStatus };
}
