"use client";

import React from 'react';
import TopBar from '@/components/TopBar';
import Sidebar from '@/components/Sidebar';
import CanvasArea from '@/components/CanvasArea';
import AIPanel from '@/components/AIPanel';
import ErrorBoundary from '@/components/ErrorBoundary';

import { RoomProvider } from "@/liveblocks.config";
import { LiveList } from "@liveblocks/client";

export default function BoardPage({ params }: { params: { id: string } }) {
  const { id } = params;

  return (
    <RoomProvider 
      id={id} 
      initialPresence={{ cursor: null, color: "#" + Math.floor(Math.random()*16777215).toString(16), name: "Guest" }}
      initialStorage={{ 
        elements: new LiveList([]),
        notes: new LiveList([])
      }}
    >
      <div className="h-screen flex flex-col overflow-hidden bg-[var(--bg-base)] select-none">
        <TopBar />
        <div className="flex flex-1 relative overflow-hidden pt-14">
          <Sidebar />
          <ErrorBoundary>
            <CanvasArea />
          </ErrorBoundary>
          <AIPanel />
        </div>
      </div>
    </RoomProvider>
  );
}
