"use client";

import React from 'react';
import { 
  MousePointer2, 
  Pencil, 
  Square, 
  Type, 
  StickyNote, 
  Hand,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize
} from 'lucide-react';
import { useBoardStore } from '@/store/useBoardStore';

const Sidebar = () => {
  const activeTool = useBoardStore((state) => state.activeTool);
  const setActiveTool = useBoardStore((state) => state.setActiveTool);
  const zoom = useBoardStore((state) => state.zoom);
  const triggerAction = useBoardStore((state) => state.triggerAction);

  const tools = [
    { id: 'selection', icon: MousePointer2, label: 'Select' },
    { id: 'freedraw', icon: Pencil, label: 'Draw' },
    { id: 'rectangle', icon: Square, label: 'Shapes' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'sticky', icon: StickyNote, label: 'Note' },
    { id: 'hand', icon: Hand, label: 'Pan' },
  ];

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-40">
      {/* Drawing Tools */}
      <aside className="bg-white border border-gray-200 rounded-2xl shadow-xl p-2 flex flex-col gap-1.5 transition-all hover:border-gray-300">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`p-3 rounded-xl transition-all duration-200 group relative ${
              activeTool === tool.id 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <tool.icon className="w-5 h-5" />
            <span className="absolute left-16 bg-gray-900 text-white text-[11px] px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap shadow-xl z-50">
              {tool.label}
              <div className="absolute left-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
            </span>
          </button>
        ))}
        
        <div className="mx-2 my-1 border-t border-gray-100" />
        
        <button 
          onClick={() => triggerAction('undo')}
          className="p-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all flex items-center justify-center"
        >
          <Undo2 className="w-5 h-5" />
        </button>
        <button 
          onClick={() => triggerAction('redo')}
          className="p-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all flex items-center justify-center"
        >
          <Redo2 className="w-5 h-5" />
        </button>
      </aside>

      {/* Zoom Controls */}
      <aside className="bg-white border border-gray-200 rounded-2xl shadow-xl p-1.5 flex flex-col items-center gap-1 transition-all hover:border-gray-300">
        <button 
          onClick={() => triggerAction('zoomIn')}
          className="p-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <div className="text-[10px] font-bold text-gray-400 py-1">
          {Math.round(zoom * 100)}%
        </div>
        <button 
          onClick={() => triggerAction('zoomOut')}
          className="p-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button 
          onClick={() => triggerAction('resetZoom')}
          className="p-2.5 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all border-t border-gray-50 mt-1"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </aside>
    </div>
  );
};

export default Sidebar;
