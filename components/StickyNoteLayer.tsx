"use client";

import React from "react";
import { useStorage, useMutation } from "@/liveblocks.config";
import StickyNote from "./StickyNote";
import { useBoardStore } from "@/store/useBoardStore";
import { v4 as uuidv4 } from "uuid";

const StickyNoteLayer = () => {
  const notes = useStorage((root) => root.notes);
  const zoom = useBoardStore((state) => state.zoom);
  const scrollX = useBoardStore((state) => state.scrollX);
  const scrollY = useBoardStore((state) => state.scrollY);
  const activeTool = useBoardStore((state) => state.activeTool);
  const setActiveTool = useBoardStore((state) => state.setActiveTool);

  const addNote = useMutation(({ storage }, x: number, y: number) => {
    const notes = storage.get("notes");
    notes.push({
      id: uuidv4(),
      x: (x - scrollX),
      y: (y - scrollY),
      text: "",
      color: "#fef08a",
    });
  }, [scrollX, scrollY]);

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (activeTool === 'sticky') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / zoom;
      const y = (e.clientY - rect.top) / zoom;
      addNote(x, y);
      setActiveTool('selection');
    }
  };

  return (
    <div 
      className={`absolute inset-0 pointer-events-none z-30 ${activeTool === 'sticky' ? 'cursor-crosshair pointer-events-auto' : ''}`}
      onClick={handleCanvasClick}
    >
      <div 
        className="absolute inset-0"
        style={{
          transform: `scale(${zoom}) translate(${scrollX}px, ${scrollY}px)`,
          transformOrigin: "0 0",
        }}
      >
        {notes?.map((note) => (
          <div key={note.id} className="pointer-events-auto">
            <StickyNote note={note} zoom={1} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StickyNoteLayer;
