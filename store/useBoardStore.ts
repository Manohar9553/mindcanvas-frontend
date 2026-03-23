import { create } from 'zustand';

export interface BoardElement {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text?: string;
  [key: string]: any; // Support for Excalidraw-specific fields
}

export interface BoardUser {
  id: string;
  name: string;
  cursor?: { x: number; y: number };
  color?: string;
}

interface BoardStore {
  elements: BoardElement[];
  users: BoardUser[];
  activeTool: string;
  zoom: number;
  scrollX: number;
  scrollY: number;
  canUndo: boolean;
  canRedo: boolean;
  
  setElements: (elements: BoardElement[]) => void;
  updateElement: (id: string, updates: Partial<BoardElement>) => void;
  setUsers: (users: BoardUser[]) => void;
  updateUserCursor: (userId: string, cursor: { x: number; y: number }) => void;
  setActiveTool: (tool: string) => void;
  setViewport: (scrollX: number, scrollY: number, zoom: number) => void;
  setHistoryStatus: (canUndo: boolean, canRedo: boolean) => void;
  triggerAction: (action: string) => void;
  lastAction: string | null;
  isAiLoading: boolean;
  aiResponse: string | null;
  setAiState: (loading: boolean, response: string | null) => void;
  excalidrawAPI: any | null;
  setExcalidrawAPI: (api: any) => void;
}

export const useBoardStore = create<BoardStore>((set) => ({
  elements: [],
  users: [],
  activeTool: 'selection',
  zoom: 1,
  scrollX: 0,
  scrollY: 0,
  canUndo: false,
  canRedo: false,
  lastAction: null,
  isAiLoading: false,
  aiResponse: null,
  excalidrawAPI: null,
  
  setElements: (elements) => set({ elements }),
  
  updateElement: (id, updates) => set((state) => ({
    elements: state.elements.map((el) => 
      el.id === id ? { ...el, ...updates } : el
    )
  })),
  
  setUsers: (users) => set({ users }),
  
  updateUserCursor: (userId, cursor) => set((state) => ({
    users: state.users.map((user) => 
      user.id === userId ? { ...user, cursor } : user
    )
  })),

  setActiveTool: (activeTool) => set({ activeTool }),
  setViewport: (scrollX, scrollY, zoom) => set({ scrollX, scrollY, zoom }),
  setHistoryStatus: (canUndo, canRedo) => set({ canUndo, canRedo }),
  triggerAction: (action) => set({ lastAction: action }),
  setAiState: (isAiLoading, aiResponse) => set({ isAiLoading, aiResponse }),
  setExcalidrawAPI: (excalidrawAPI) => set({ excalidrawAPI }),
}));
