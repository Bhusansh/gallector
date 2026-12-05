"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  CollectionItem,
  CollectorProfileData,
  DEFAULT_PROFILE,
  GallectorCollection,
  INITIAL_COLLECTIONS,
  INITIAL_ITEMS,
} from "./gallectorData";

const STORAGE_KEY = "gallector_frontend_store_v1";

interface GallectorStoreState {
  profile: CollectorProfileData;
  collections: GallectorCollection[];
  items: CollectionItem[];
}

const DEFAULT_STATE: GallectorStoreState = {
  profile: DEFAULT_PROFILE,
  collections: INITIAL_COLLECTIONS,
  items: INITIAL_ITEMS,
};

let memoryState: GallectorStoreState = DEFAULT_STATE;
const listeners = new Set<() => void>();
let initializedFromStorage = false;

function readStorageOnce(): GallectorStoreState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  if (!initializedFromStorage) {
    initializedFromStorage = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GallectorStoreState;
        if (parsed.collections && parsed.items && parsed.profile) {
          memoryState = parsed;
        }
      }
    } catch {
      // Keep default state
    }
  }
  return memoryState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): GallectorStoreState {
  return readStorageOnce();
}

function getServerSnapshot(): GallectorStoreState {
  return DEFAULT_STATE;
}

function commitState(next: GallectorStoreState) {
  memoryState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors in local preview
    }
  }
  listeners.forEach((listener) => listener());
}

export function useGallectorStore(authHandle?: string) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const activeHandle = authHandle || state.profile.handle;

  const updateProfile = useCallback(
    (patch: Partial<CollectorProfileData>) => {
      const current = getSnapshot();
      commitState({
        ...current,
        profile: { ...current.profile, ...patch },
      });
    },
    []
  );

  const addCollection = useCallback(
    (
      input: Omit<
        GallectorCollection,
        "id" | "ownerHandle" | "ownerInitials" | "likes" | "createdAt"
      >
    ) => {
      const current = getSnapshot();
      const handle = authHandle || current.profile.handle;
      const id = `col-${Date.now()}`;
      const initials = handle.slice(0, 2).toUpperCase() || "GC";
      const newCol: GallectorCollection = {
        ...input,
        id,
        ownerHandle: handle,
        ownerInitials: initials,
        likes: 0,
        createdAt: "2026-12-05",
      };
      commitState({
        ...current,
        collections: [newCol, ...current.collections],
      });
      return newCol;
    },
    [authHandle]
  );

  const toggleFeatured = useCallback((collectionId: string) => {
    const current = getSnapshot();
    commitState({
      ...current,
      collections: current.collections.map((col) =>
        col.id === collectionId ? { ...col, featured: !col.featured } : col
      ),
    });
  }, []);

  const updateCollectionPrivacy = useCallback(
    (collectionId: string, privacy: GallectorCollection["privacy"]) => {
      const current = getSnapshot();
      commitState({
        ...current,
        collections: current.collections.map((col) =>
          col.id === collectionId ? { ...col, privacy } : col
        ),
      });
    },
    []
  );

  const addItem = useCallback((input: Omit<CollectionItem, "id">) => {
    const current = getSnapshot();
    const newItem: CollectionItem = {
      ...input,
      id: `item-${Date.now()}`,
    };
    commitState({
      ...current,
      items: [newItem, ...current.items],
    });
    return newItem;
  }, []);

  const removeItem = useCallback((itemId: string) => {
    const current = getSnapshot();
    commitState({
      ...current,
      items: current.items.filter((it) => it.id !== itemId),
    });
  }, []);

  return {
    profile: {
      ...state.profile,
      handle: activeHandle,
    },
    collections: state.collections,
    items: state.items,
    updateProfile,
    addCollection,
    toggleFeatured,
    updateCollectionPrivacy,
    addItem,
    removeItem,
  };
}
