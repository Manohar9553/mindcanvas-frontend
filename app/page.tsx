"use client";

import React from 'react';
import Link from 'next/link';
import { Plus, ArrowRight, MousePointer2, Share2, Users } from 'lucide-react';

export default function HomePage() {
  const generateBoardId = () => {
    return Math.random().toString(36).substring(2, 9);
  };

  const boardId = generateBoardId();

  return (
    <div className="min-h-screen bg-white selection:bg-indigo-100 flex flex-col items-center justify-center p-6 sm:p-24 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-400 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl text-center space-y-12 relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-semibold border border-indigo-100 shadow-sm transition-all hover:scale-105 cursor-pointer">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            MindCanvas AI is now in Beta
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Visualize your ideas, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              real-time.
            </span>
          </h1>
          
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            The intelligent whiteboard designed for creative collaboration. 
            Brainstorm, design, and share ideas effortlessly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link 
            href={`/board/${boardId}`}
            className="group flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-lg hover:shadow-indigo-200 hover:-translate-y-1 active:scale-95 w-full sm:w-auto"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            Create Board
            <ArrowRight className="w-5 h-5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
          </Link>
          <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl text-lg font-bold transition-all w-full sm:w-auto hover:border-gray-300">
            View Templates
          </button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16">
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3 text-left">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
              <MousePointer2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900">Infinite Canvas</h3>
            <p className="text-sm text-gray-500">Never run out of space for your big ideas.</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3 text-left">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900">Live Collab</h3>
            <p className="text-sm text-gray-500">Work together synchronously with anyone.</p>
          </div>
          <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm space-y-3 text-left">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
              <Share2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900">Easy Export</h3>
            <p className="text-sm text-gray-500">Share your board in one click or export to PNG/SVG.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
