"use client";

import React, { useState, useEffect, useCallback } from "react";
import { StickyNote as StickyNoteType } from "@/liveblocks.config";
import { useMutation } from "@/liveblocks.config";
import { Trash2 } from "lucide-react";

interface Props {
  note: StickyNoteType;
  zoom: number;
}

const StickyNote = React.memo(({ note, zoom }: Props) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const updateNote = useMutation(({ storage }, id: string, updates: Partial<StickyNoteType>) => {
    const notes = storage.get("notes");
    const index = notes.findIndex((n) => n.id === id);
    if (index !== -1) {
      const existing = notes.get(index);
      notes.set(index, { ...existing, ...updates } as StickyNoteType);
    }
  }, []);

  const deleteNote = useMutation(({ storage }, id: string) => {
    const notes = storage.get("notes");
    const index = notes.findIndex((n) => n.id === id);
    if (index !== -1) {
      notes.delete(index);
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === "TEXTAREA") return;
    setIsDragging(true);
    setDragOffset({
      x: e.clientX / zoom - note.x,
      y: e.clientY / zoom - note.y,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updateNote(note.id, {
        x: e.clientX / zoom - dragOffset.x,
        y: e.clientY / zoom - dragOffset.y,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset, note.id, updateNote, zoom]);

  return (
    <div
      onMouseDown={handleMouseDown}
      className={`absolute group p-4 shadow-lg rounded-sm transition-shadow ${
        isDragging ? "shadow-2xl scale-105 cursor-grabbing" : "cursor-grab"
      }`}
      style={{
        left: note.x,
        top: note.y,
        width: 180,
        height: 180,
        backgroundColor: note.color || "#fef08a",
        transform: `scale(${zoom})`,
        transformOrigin: "top left",
        zIndex: isDragging ? 50 : 10,
      }}
    >
      <button
        onClick={() => deleteNote(note.id)}
        className="absolute top-2 right-2 p-1 rounded-full bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/10 text-black/40 hover:text-red-500"
      >
        <Trash2 className="w-3 h-3" />
      </button>
      <textarea
        value={note.text}
        onChange={(e) => updateNote(note.id, { text: e.target.value })}
        className="w-full h-full bg-transparent border-none outline-none resize-none text-sm font-medium text-amber-900 placeholder:text-amber-700/30"
        placeholder="Type something..."
        spellCheck={false}
      />
    </div>
  );
}, (prev, next) =>
  prev.note.id === next.note.id &&
  prev.note.x === next.note.x &&
  prev.note.y === next.note.y &&
  prev.note.text === next.note.text &&
  prev.note.color === next.note.color &&
  prev.zoom === next.zoom
);

StickyNote.displayName = "StickyNote";

export default StickyNote;
