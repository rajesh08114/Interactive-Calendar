interface WeekHeaderProps {
  days: string[];
}

export function WeekHeader({ days }: WeekHeaderProps) {
  return (
    <div className="grid grid-cols-7 gap-y-1">
      {days.map((day) => (
        <div key={day} className="py-1 text-center text-[11px] tracking-[0.2em] text-muted-foreground/70 uppercase">
          {day}
        </div>
      ))}
    </div>
  );
}
