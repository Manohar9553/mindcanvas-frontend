import { useBoardStore, BoardElement, BoardUser } from '@/store/useBoardStore';

/**
 * Custom hook to access and manage board state.
 * Encapsulates the store logic for easy consumption in components.
 */
export const useBoardState = () => {
  const elements = useBoardStore((state) => state.elements);
  const users = useBoardStore((state) => state.users);
  
  const setElements = useBoardStore((state) => state.setElements);
  const updateElement = useBoardStore((state) => state.updateElement);
  const setUsers = useBoardStore((state) => state.setUsers);
  const updateUserCursor = useBoardStore((state) => state.updateUserCursor);

  return {
    elements,
    users,
    setElements,
    updateElement,
    setUsers,
    updateUserCursor,
  };
};
