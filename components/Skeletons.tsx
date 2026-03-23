"use client";

import React from "react";

interface SkeletonProps {
  className?: string;
}

// Generic shimmer skeleton block
export const Skeleton = ({ className = "" }: SkeletonProps) => (
  <div className={`skeleton ${className}`} />
);

// Board card skeleton for the home page
export const BoardCardSkeleton = () => (
  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 space-y-3 overflow-hidden">
    <Skeleton className="h-36 w-full rounded-xl" />
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

// Full-page loading skeleton for the board editor
export const BoardPageSkeleton = () => (
  <div className="h-screen w-screen flex flex-col bg-[var(--bg-base)] overflow-hidden">
    {/* TopBar skeleton */}
    <div className="h-14 border-b border-[var(--border)] bg-[var(--bg-surface)] px-4 flex items-center gap-3 flex-shrink-0">
      <Skeleton className="h-8 w-8 rounded-xl" />
      <Skeleton className="h-4 w-40" />
      <div className="ml-auto flex gap-2">
        <Skeleton className="h-8 w-20 rounded-xl" />
        <Skeleton className="h-8 w-8 rounded-xl" />
      </div>
    </div>
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar skeleton */}
      <div className="w-14 border-r border-[var(--border)] bg-[var(--bg-surface)] flex flex-col items-center py-4 gap-3">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-10 w-10 rounded-xl" />
        ))}
      </div>
      {/* Canvas skeleton */}
      <div className="flex-1 bg-[var(--bg-base)] relative flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl skeleton mx-auto" />
          <Skeleton className="h-4 w-32 mx-auto" />
        </div>
      </div>
    </div>
  </div>
);

// Empty state for boards list
export const EmptyBoardsState = ({ onCreate }: { onCreate: () => void }) => (
  <div className="flex flex-col items-center justify-center py-24 text-center space-y-5">
    <div className="w-24 h-24 rounded-3xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center mx-auto">
      <svg className="w-12 h-12 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      </svg>
    </div>
    <div>
      <h3 className="text-xl font-bold text-[var(--text-primary)]">No boards yet</h3>
      <p className="text-sm text-[var(--text-muted)] mt-1">Create your first board to start brainstorming.</p>
    </div>
    <button
      onClick={onCreate}
      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 active:scale-95"
    >
      Create Board
    </button>
  </div>
);

// Empty notes state inside the AI panel
export const EmptyNotesState = () => (
  <div className="flex flex-col items-center justify-center py-8 text-center space-y-2 opacity-70">
    <svg className="w-8 h-8 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
    <p className="text-xs font-medium text-[var(--text-muted)]">Add sticky notes to enable AI actions</p>
  </div>
);
