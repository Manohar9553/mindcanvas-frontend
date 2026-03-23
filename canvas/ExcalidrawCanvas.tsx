import React, { useCallback } from "react";
import dynamic from "next/dynamic";
import { useBoardStore } from "@/store/useBoardStore";
import { useMutation, useMyPresence, useOthers, useStorage } from "@/liveblocks.config";
import Cursor from "@/components/Cursor";
import { useDebounce, useThrottle } from "@/hooks/useDebounce";

// Dynamic import to avoid SSR issues with Excalidraw
const Excalidraw = dynamic(
  async () => {
    const { Excalidraw } = await import("@excalidraw/excalidraw");
    return Excalidraw;
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full w-full bg-gray-50">
        <div className="text-gray-400 animate-pulse font-medium">Loading Canvas...</div>
      </div>
    ),
  }
);

const ExcalidrawCanvas = React.memo(() => {
  // Zustand State — use stable selectors to avoid re-renders
  const setStoreElements = useBoardStore(useCallback((s) => s.setElements, []));
  const activeTool = useBoardStore((state) => state.activeTool);
  const lastAction = useBoardStore((state) => state.lastAction);
  const triggerAction = useBoardStore(useCallback((s) => s.triggerAction, []));
  const setViewport = useBoardStore(useCallback((s) => s.setViewport, []));
  const excalidrawAPI = useBoardStore((state) => state.excalidrawAPI);
  const setExcalidrawAPI = useBoardStore(useCallback((s) => s.setExcalidrawAPI, []));
  
  // Liveblocks Storage
  const elements = useStorage((root) => root.elements);
  
  // Presence
  const [, updateMyPresence] = useMyPresence();
  const others = useOthers();

  const syncElementsMutation = useMutation(({ storage }, updatedElements: any[]) => {
    const liveElements = storage.get("elements");
    liveElements.clear();
    updatedElements.forEach((el) => {
      liveElements.push(el);
    });
  }, []);

  // Debounce Liveblocks sync — prevents flooding on rapid drawing (200ms)
  const syncElements = useDebounce(syncElementsMutation, 200);

  // Throttle viewport sync — no faster than 10 fps (100ms)
  const setViewportDebounced = useDebounce(setViewport, 100);

  // Throttle pointer presence — 50ms keeps cursors smooth without overhead
  const updatePresence = useThrottle(
    useCallback((x: number, y: number) => {
      updateMyPresence({ cursor: { x, y } });
    }, [updateMyPresence]),
    50
  );

  // Memoized handlers for Excalidraw to avoid unstable prop references
  const handleChange = useCallback((updatedElements: any, appState: any) => {
    setStoreElements(updatedElements);
    syncElements(updatedElements);
    setViewportDebounced(appState.scrollX, appState.scrollY, appState.zoom.value);
  }, [setStoreElements, syncElements, setViewportDebounced]);

  const handlePointerUpdate = useCallback((payload: any) => {
    updatePresence(payload.pointer.x, payload.pointer.y);
  }, [updatePresence]);

  const handleExcalidrawAPI = useCallback((api: any) => {
    setExcalidrawAPI(api);
  }, [setExcalidrawAPI]);

  const clearBoard = useMutation(({ storage }) => {
    storage.get("elements").clear();
    storage.get("notes").clear(); // Also clear notes
    if (excalidrawAPI) {
      excalidrawAPI.updateScene({ elements: [] });
    }
  }, [excalidrawAPI]);

  // Handle actions from store
  React.useEffect(() => {
    if (!excalidrawAPI || !lastAction) return;

    switch (lastAction) {
      case "undo":
        excalidrawAPI.history.undo();
        break;
      case "redo":
        excalidrawAPI.history.redo();
        break;
      case "zoomIn":
        excalidrawAPI.setZoom(excalidrawAPI.getAppState().zoom.value + 0.1);
        break;
      case "zoomOut":
        excalidrawAPI.setZoom(excalidrawAPI.getAppState().zoom.value - 0.1);
        break;
      case "resetZoom":
        excalidrawAPI.setZoom(1);
        break;
      case "clear":
        clearBoard();
        break;
      case "export":
        alert("Exporting to PNG...");
        break;
    }

    triggerAction("");
  }, [lastAction, excalidrawAPI, triggerAction, clearBoard]);

  // Sync active tool from store to Excalidraw
  React.useEffect(() => {
    if (excalidrawAPI) {
      // If tool is "sticky", we don't change Excalidraw tool, 
      // but we might want to change it to "selection" to allow clicking notes
      if (activeTool === 'sticky') {
        excalidrawAPI.setActiveTool({ type: 'selection' });
      } else {
        excalidrawAPI.setActiveTool({ type: activeTool });
      }
    }
  }, [activeTool, excalidrawAPI]);

  return (
    <div className="h-full w-full relative overflow-hidden">
      {/* Remote Cursors */}
      {others.map(({ connectionId, presence }) => {
        if (!presence || !presence.cursor) return null;
        return (
          <Cursor
            key={connectionId}
            color={presence.color || "#000"}
            x={presence.cursor.x}
            y={presence.cursor.y}
            name={presence.name || "Guest"}
          />
        );
      })}

      <Excalidraw
        excalidrawAPI={handleExcalidrawAPI}
        onChange={handleChange}
        onPointerUpdate={handlePointerUpdate}
        initialData={{
          elements: elements || [],
          appState: { 
            viewBackgroundColor: "#F9FAFB",
            currentItemFontFamily: 1,
            gridSize: 20,
          },
          scrollToContent: true,
        }}
        UIOptions={{
          canvasActions: {
            changeViewBackgroundColor: false,
            clearCanvas: false,
            loadScene: false,
            saveToActiveFile: false,
            toggleTheme: false,
            export: false,
          },
        }}
      />
    </div>
  );
})

ExcalidrawCanvas.displayName = "ExcalidrawCanvas";

export default ExcalidrawCanvas;
