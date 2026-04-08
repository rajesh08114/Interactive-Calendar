"use client";

import { useEffect, useState } from "react";

import { DateRange, Note, NoteColor } from "@/types/calendar";

const STORAGE_KEY = "wall-calendar-notes";

interface StoredNote {
  id: string;
  content: string;
  color: NoteColor;
  createdAt: number;
  dateRange: {
    start: string | null;
    end: string | null;
  };
}

function reviveStoredNotes(value: string | null): Note[] {
  if (!value) {
    return [];
  }

  try {
    const parsed = JSON.parse(value) as StoredNote[];

    return parsed
      .map((note) => ({
        id: note.id,
        content: note.content,
        color: note.color,
        createdAt: note.createdAt,
        dateRange: {
          start: note.dateRange.start ? new Date(note.dateRange.start) : null,
          end: note.dateRange.end ? new Date(note.dateRange.end) : null,
        },
      }))
      .filter(
        (note) =>
          !Number.isNaN(note.createdAt) &&
          note.content.trim().length > 0 &&
          (note.dateRange.start === null || !Number.isNaN(note.dateRange.start.getTime())) &&
          (note.dateRange.end === null || !Number.isNaN(note.dateRange.end.getTime()))
      );
  } catch {
    return [];
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setNotes(reviveStoredNotes(window.localStorage.getItem(STORAGE_KEY)));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const payload = notes.map((note) => ({
      ...note,
      dateRange: {
        start: note.dateRange.start ? note.dateRange.start.toISOString() : null,
        end: note.dateRange.end ? note.dateRange.end.toISOString() : null,
      },
    }));

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [notes, isLoaded]);

  const addNote = (content: string, dateRange: DateRange, color: NoteColor = "amber") => {
    const note: Note = {
      id: crypto.randomUUID(),
      content,
      dateRange,
      color,
      createdAt: Date.now(),
    };

    setNotes((current) => [note, ...current]);
    return note.id;
  };

  const deleteNote = (id: string) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  };

  const updateNote = (id: string, content: string) => {
    setNotes((current) =>
      current.map((note) => (note.id === id ? { ...note, content: content.trim() || note.content } : note))
    );
  };

  return { notes, addNote, deleteNote, updateNote };
}
