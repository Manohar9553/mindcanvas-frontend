"use client";

import React from 'react';
import ExcalidrawCanvas from '@/canvas/ExcalidrawCanvas';
import StickyNoteLayer from './StickyNoteLayer';

const CanvasArea = () => {
  return (
    <main className="flex-1 relative bg-gray-50 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <StickyNoteLayer />
      <ExcalidrawCanvas />

      {/*
        Note: The Sidebar and TopBar are fixed on top of this area.
        Excalidraw has its own UI, but we can customize what shows up.
      */}
    </main>
  );
};

export default CanvasArea;
