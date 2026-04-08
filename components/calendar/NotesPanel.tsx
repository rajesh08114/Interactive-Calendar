"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { PenLine, Plus } from "lucide-react";

import { NoteCard } from "@/components/calendar/NoteCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { DateRange, Note, NoteColor } from "@/types/calendar";

interface NotesPanelProps {
  notes: Note[];
  selectedRange: DateRange;
  onAddNote: (content: string, range: DateRange, color: NoteColor) => string;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (id: string, content: string) => void;
  onClearRange: () => void;
}

const COLORS: NoteColor[] = ["amber", "sage", "rose", "sky"];

const COLOR_STYLES: Record<NoteColor, string> = {
  amber: "bg-amber-300",
  sage: "bg-emerald-300",
  rose: "bg-rose-300",
  sky: "bg-sky-300",
};

function getRangeLabel(selectedRange: DateRange) {
  if (!selectedRange.start) {
    return "No date selected";
  }

  if (!selectedRange.end) {
    return `From ${format(selectedRange.start, "MMM d")}`;
  }

  return `${format(selectedRange.start, "MMM d")} - ${format(selectedRange.end, "MMM d")}`;
}

export function NotesPanel({
  notes,
  selectedRange,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onClearRange,
}: NotesPanelProps) {
  const [draft, setDraft] = useState("");
  const [color, setColor] = useState<NoteColor>("amber");
  const [isExpanded, setIsExpanded] = useState(false);

  const canSubmit = draft.trim().length > 0 && Boolean(selectedRange.start);

  const handleAdd = () => {
    if (!canSubmit) {
      return;
    }

    onAddNote(draft.trim(), selectedRange, color);
    setDraft("");
    onClearRange();
  };

  return (
    <section className="group border-t border-ink/10 p-4 md:p-6">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PenLine size={14} className="text-muted-foreground" />
          <span className="text-xs font-mono tracking-[0.2em] text-muted-foreground uppercase">Notes</span>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded((current) => !current)}
          className="text-xs text-muted-foreground/90 transition-colors hover:text-ink font-medium"
        >
          {isExpanded ? "Collapse" : "Expand"}
        </button>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-ink/6 px-2 py-0.5 text-xs font-mono text-ink/65">{getRangeLabel(selectedRange)}</span>
        {selectedRange.start ? (
          <button
            type="button"
            onClick={onClearRange}
            className="text-[10px] text-muted-foreground/70 transition-colors hover:text-sunday"
          >
            x clear
          </button>
        ) : null}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Add a note for the selected date range..."
              className="mb-2 min-h-[72px] resize-none border-ink/20 bg-white/65 text-sm"
              onKeyDown={(event) => {
                if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                  handleAdd();
                }
              }}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {COLORS.map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => setColor(swatch)}
                    aria-label={`Choose ${swatch} color`}
                    className={cn(
                      "h-5 w-5 rounded-full border-2 transition-transform",
                      COLOR_STYLES[swatch],
                      color === swatch ? "scale-110 border-ink/45" : "border-transparent"
                    )}
                  />
                ))}
              </div>
              <Button
                size="sm"
                onClick={handleAdd}
                disabled={!canSubmit}
                className="h-7 bg-ink px-3 text-xs font-mono text-paper hover:bg-ink/85"
              >
                <Plus size={12} />
                Add note
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-3 max-h-40 space-y-2 overflow-y-auto pr-1">
        <AnimatePresence>
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={onDeleteNote} onUpdate={onUpdateNote} />
          ))}
        </AnimatePresence>
        {!isExpanded && notes.length === 0 ? (
          <p className="py-2 text-center text-xs font-mono text-muted-foreground/70">
            Select dates and expand to add your first note.
          </p>
        ) : null}
      </div>
    </section>
  );
}
