"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Note, NoteColor } from "@/types/calendar";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
}

const NOTE_COLORS: Record<NoteColor, string> = {
  amber: "bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-900/60",
  sage: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-900/60",
  rose: "bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-900/60",
  sky: "bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:border-sky-900/60",
};

function formatRange(note: Note) {
  if (!note.dateRange.start) {
    return "No range";
  }

  if (!note.dateRange.end) {
    return `From ${format(note.dateRange.start, "MMM d")}`;
  }

  return `${format(note.dateRange.start, "MMM d")} - ${format(note.dateRange.end, "MMM d")}`;
}

export function NoteCard({ note, onDelete, onUpdate }: NoteCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(note.content);

  const save = () => {
    onUpdate(note.id, draft);
    setIsEditing(false);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn(
        "animate__animated animate__fadeInUp animate__faster rounded-lg border p-2.5",
        NOTE_COLORS[note.color]
      )}
    >
      <div className="mb-1 flex items-center justify-between gap-2">
        <p className="text-[10px] font-mono tracking-[0.14em] text-muted-foreground uppercase">{formatRange(note)}</p>
        <div className="flex items-center gap-1">
          {isEditing ? (
            <>
              <Button size="icon-xs" variant="ghost" onClick={save} aria-label="Save note">
                <Check />
              </Button>
              <Button
                size="icon-xs"
                variant="ghost"
                onClick={() => {
                  setDraft(note.content);
                  setIsEditing(false);
                }}
                aria-label="Cancel edit"
              >
                <X />
              </Button>
            </>
          ) : (
            <Button size="icon-xs" variant="ghost" onClick={() => setIsEditing(true)} aria-label="Edit note">
              <Pencil />
            </Button>
          )}
          <Button size="icon-xs" variant="ghost" onClick={() => onDelete(note.id)} aria-label="Delete note">
            <Trash2 />
          </Button>
        </div>
      </div>
      {isEditing ? (
        <Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="min-h-16 resize-none bg-white/70 dark:bg-black/20 text-xs"
        />
      ) : (
        <p className="text-sm text-ink/90">{note.content}</p>
      )}
    </motion.article>
  );
}
