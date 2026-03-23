"use client";

import React from "react";
import { Sparkles, Brain, Layout, GitBranch, Loader2, X, CheckCircle2 } from "lucide-react";
import { useBoardStore } from "@/store/useBoardStore";
import { useStorage } from "@/liveblocks.config";
import { buildCategoryElements, buildMindMapElements } from "@/utils/aiCanvas";

const AIPanel = () => {
  const isAiLoading = useBoardStore((state) => state.isAiLoading);
  const aiResponse = useBoardStore((state) => state.aiResponse);
  const setAiState = useBoardStore((state) => state.setAiState);
  const excalidrawAPI = useBoardStore((state) => state.excalidrawAPI);
  const notes = useStorage((root) => root.notes);

  const handleAIAction = async (action: "summarize" | "organize" | "diagram") => {
    if (!notes || notes.length === 0) {
      alert("Add some sticky notes first!");
      return;
    }

    setAiState(true, null);

    const notesText = notes.map((n) => n.text).filter(Boolean).join("\n");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, notes: notesText }),
      });

      const data = await response.json();

      // Render AI response visually on the Excalidraw canvas
      if (excalidrawAPI && data.data) {
        let newElements: any[] = [];

        if (data.data.type === "categories") {
          newElements = buildCategoryElements(data.data.categories);
        } else if (data.data.type === "mindmap") {
          newElements = buildMindMapElements(data.data.root, data.data.branches);
        }

        if (newElements.length > 0) {
          // Merge with existing elements
          const existing = excalidrawAPI.getSceneElements();
          excalidrawAPI.updateScene({
            elements: [...existing, ...newElements],
          });

          // Scroll to make the new elements visible
          excalidrawAPI.scrollToContent(newElements, { animate: true, duration: 600 });
        }
      }

      setAiState(false, data.text || "No response from AI.");
    } catch (error) {
      console.error("AI Action failed:", error);
      setAiState(false, "Failed to connect to AI service.");
    }
  };

  return (
    <aside className="fixed right-6 top-20 bottom-24 w-80 z-40 flex flex-col pointer-events-none">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl flex flex-col h-full pointer-events-auto overflow-hidden transition-all hover:border-gray-300">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-indigo-50/60 to-purple-50/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-100">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-sm leading-tight">AI Assistant</h2>
              <p className="text-[10px] text-gray-400 font-medium">Visual Intelligence Layer</p>
            </div>
          </div>
          {aiResponse && (
            <button
              onClick={() => setAiState(false, null)}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Result Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {!aiResponse && !isAiLoading && (
            <div className="text-center py-8 space-y-3">
              <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto">
                <Brain className="w-8 h-8 text-indigo-300" />
              </div>
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                Select an AI action below.<br />Results will render directly on the canvas.
              </p>
            </div>
          )}

          {isAiLoading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4 text-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
                  <Loader2 className="w-7 h-7 text-indigo-600 animate-spin" />
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-indigo-100 animate-ping opacity-30" />
              </div>
              <div>
                <p className="text-sm font-bold text-indigo-900">Processing Ideas...</p>
                <p className="text-xs text-gray-400 mt-1">Generating visual layout</p>
              </div>
            </div>
          )}

          {aiResponse && !isAiLoading && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold">Rendered on canvas</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 text-gray-800 whitespace-pre-wrap text-xs font-medium leading-relaxed">
                {aiResponse}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50/80 border-t border-gray-100 space-y-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">AI Actions</p>
          {[
            { action: "summarize" as const, icon: Brain, label: "Summarize Board", desc: "Generate a written summary" },
            { action: "organize" as const, icon: Layout, label: "Organize Themes", desc: "Auto-group by category" },
            { action: "diagram" as const, icon: GitBranch, label: "Generate Mind Map", desc: "Create visual diagram" },
          ].map(({ action, icon: Icon, label, desc }) => (
            <button
              key={action}
              disabled={isAiLoading}
              onClick={() => handleAIAction(action)}
              className="w-full flex items-center gap-3 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-left hover:border-indigo-300 hover:bg-indigo-50/30 transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 group"
            >
              <div className="w-8 h-8 bg-gray-100 group-hover:bg-indigo-100 rounded-lg flex items-center justify-center transition-colors flex-shrink-0">
                <Icon className="w-4 h-4 text-gray-500 group-hover:text-indigo-600 transition-colors" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800 leading-tight">{label}</p>
                <p className="text-[10px] text-gray-400 leading-tight mt-0.5">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default AIPanel;
