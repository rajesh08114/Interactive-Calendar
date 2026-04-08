export type SelectionState = "idle" | "selecting" | "selected";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export type NoteColor = "amber" | "sage" | "rose" | "sky";

export interface Note {
  id: string;
  content: string;
  dateRange: DateRange;
  color: NoteColor;
  createdAt: number;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  holiday?: string;
}

export interface MonthImage {
  src: string;
  credit: string;
  palette: [string, string];
}

export type DateStatus = "default" | "start" | "end" | "inRange";
