"use client";

import { Share2, Menu, ChevronDown, Download, Trash2, Sun, Moon } from 'lucide-react';
import { useBoardStore } from '@/store/useBoardStore';
import { useTheme } from './ThemeProvider';

const TopBar = () => {
  const triggerAction = useBoardStore((state) => state.triggerAction);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 h-14 border-b border-[var(--border)] bg-[var(--bg-surface)] flex items-center justify-between px-3 sm:px-4 z-50 shadow-[var(--shadow-sm)]">
      {/* Left — Logo + Board Name */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        <button className="p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors text-[var(--text-muted)] flex-shrink-0">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100/50 flex-shrink-0">
            <span className="text-white font-bold text-lg sm:text-xl">M</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 group cursor-pointer px-2 py-1 hover:bg-[var(--bg-elevated)] rounded-lg transition-all min-w-0">
            <h1 className="font-bold text-[var(--text-primary)] text-sm truncate">Untitled Board</h1>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] flex-shrink-0" />
          </div>
        </div>
      </div>

      {/* Right — Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Board actions — hidden on mobile */}
        <div className="hidden md:flex items-center gap-1 border-r border-[var(--border)] pr-3 mr-1">
          <button
            onClick={() => triggerAction('export')}
            className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button
            onClick={() => triggerAction('clear')}
            className="flex items-center gap-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-[var(--bg-elevated)] rounded-xl transition-all text-[var(--text-secondary)] flex-shrink-0"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark'
            ? <Sun className="w-4 h-4 text-amber-400" />
            : <Moon className="w-4 h-4" />
          }
        </button>

        {/* Collaborators */}
        <div className="hidden sm:flex -space-x-2 mr-1">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[var(--bg-surface)] bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-xs font-bold text-indigo-600 dark:text-indigo-300 hover:z-10 cursor-pointer shadow-sm">
              U{i}
            </div>
          ))}
        </div>

        {/* Share */}
        <button className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-md shadow-indigo-200 dark:shadow-indigo-900/30 active:scale-95">
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>
    </header>
  );
};

export default TopBar;
