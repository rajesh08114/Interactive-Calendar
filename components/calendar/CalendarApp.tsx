"use client";

import { useEffect } from "react";
import { format } from "date-fns";

import { CalendarShell } from "@/components/calendar/CalendarShell";
import { DateGrid } from "@/components/calendar/DateGrid";
import { HeroPanel } from "@/components/calendar/HeroPanel";
import { NotesPanel } from "@/components/calendar/NotesPanel";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useCalendar } from "@/hooks/useCalendar";
import { useDateRange } from "@/hooks/useDateRange";
import { useNotes } from "@/hooks/useNotes";
import { MONTH_IMAGES } from "@/lib/monthImages";

export function CalendarApp() {
  const { viewDate, days, prevMonth, nextMonth, goToToday } = useCalendar();
  const { range, clearRange, getDateStatus, handleDateClick, setHoverDate } = useDateRange();
  const { notes, addNote, deleteNote, updateNote } = useNotes();

  useEffect(() => {
    const monthKey = format(viewDate, "M");
    const image = MONTH_IMAGES[monthKey];
    document.documentElement.style.setProperty("--dynamic-primary", image.palette[0]);
    document.documentElement.style.setProperty("--dynamic-accent", image.palette[1]);
  }, [viewDate]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        prevMonth();
      }
      if (event.key === "ArrowRight") {
        nextMonth();
      }
      if (event.key === "Escape") {
        clearRange();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [clearRange, nextMonth, prevMonth]);

  return (
    <TooltipProvider>
      <div
        className="min-h-screen bg-background p-4 md:p-8 transition-colors duration-500"
        style={{
          backgroundImage: `
            radial-gradient(circle at 12% 12%, color-mix(in oklab, var(--dynamic-accent) 25%, transparent), transparent 40%),
            radial-gradient(circle at 88% 88%, color-mix(in oklab, var(--dynamic-primary) 20%, transparent), transparent 45%)
          `
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <CalendarShell>
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <HeroPanel
                viewDate={viewDate}
                onPrev={prevMonth}
                onNext={nextMonth}
                onToday={goToToday}
              />
              <div className="hidden w-px shrink-0 bg-linear-to-b from-transparent via-ink/15 to-transparent md:block" />
              <div className="flex min-h-0 flex-1 flex-col">
                <DateGrid
                  days={days}
                  viewDate={viewDate}
                  getDateStatus={getDateStatus}
                  onDateClick={handleDateClick}
                  onDateHover={setHoverDate}
                />
              </div>
            </div>
            
            <NotesPanel
              notes={notes}
              selectedRange={range}
              onAddNote={addNote}
              onDeleteNote={deleteNote}
              onUpdateNote={updateNote}
              onClearRange={clearRange}
            />
          </CalendarShell>
        </div>
      </div>
    </TooltipProvider>
  );
}
