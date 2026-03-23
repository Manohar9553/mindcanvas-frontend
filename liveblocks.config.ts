import { createClient, LiveList } from "@liveblocks/client";
import { createRoomContext } from "@liveblocks/react";

const client = createClient({
  publicApiKey: "pk_dev_placeholder", // User should replace this with their actual key
});

// Presence represents the properties that will be shared in real-time between users.
// In this case, we share each user's cursor position and a unique color.
type Presence = {
  cursor: { x: number; y: number } | null;
  color: string;
  name: string;
};

export type StickyNote = {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
};

// Storage represents the shared state that persists in the room.
type Storage = {
  elements: LiveList<any>;
  notes: LiveList<StickyNote>;
};

export const {
  RoomProvider,
  useRoom,
  useMyPresence,
  useOthers,
  useStorage,
  useMutation,
  /* ...all other hooks */
} = createRoomContext<Presence, Storage>(client);
