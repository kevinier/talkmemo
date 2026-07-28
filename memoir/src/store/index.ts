import { create } from 'zustand';
import type { Memoir, SortMode, Collection, User } from '../types';

interface MemoirStore {
  memoirs: Memoir[];
  sortMode: SortMode;
  isLoading: boolean;

  setSortMode: (mode: SortMode) => void;
  addMemoir: (memoir: Memoir) => void;
  updateMemoir: (id: string, updates: Partial<Memoir>) => void;
  deleteMemoir: (id: string) => void;
  setMemoirs: (memoirs: Memoir[]) => void;
  getMemoirById: (id: string) => Memoir | undefined;
}

export const useMemoirStore = create<MemoirStore>((set, get) => ({
  memoirs: [],
  sortMode: 'entry_date',
  isLoading: false,

  setSortMode: (mode) => set({ sortMode: mode }),

  addMemoir: (memoir) =>
    set((state) => ({
      memoirs: [memoir, ...state.memoirs],
    })),

  updateMemoir: (id, updates) =>
    set((state) => ({
      memoirs: state.memoirs.map((m) =>
        m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
      ),
    })),

  deleteMemoir: (id) =>
    set((state) => ({
      memoirs: state.memoirs.filter((m) => m.id !== id),
    })),

  setMemoirs: (memoirs) => set({ memoirs }),

  getMemoirById: (id) => get().memoirs.find((m) => m.id === id),
}));

interface CollectionStore {
  collections: Collection[];
  isLoading: boolean;

  setCollections: (collections: Collection[]) => void;
  addCollection: (collection: Collection) => void;
  updateCollection: (id: string, updates: Partial<Collection>) => void;
  deleteCollection: (id: string) => void;
}

export const useCollectionStore = create<CollectionStore>((set) => ({
  collections: [],
  isLoading: false,

  setCollections: (collections) => set({ collections }),

  addCollection: (collection) =>
    set((state) => ({
      collections: [collection, ...state.collections],
    })),

  updateCollection: (id, updates) =>
    set((state) => ({
      collections: state.collections.map((c) =>
        c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
      ),
    })),

  deleteCollection: (id) =>
    set((state) => ({
      collections: state.collections.filter((c) => c.id !== id),
    })),
}));

interface UserStore {
  user: User | null;
  isOnboarded: boolean;

  setUser: (user: User | null) => void;
  setOnboarded: (value: boolean) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isOnboarded: true,

  setUser: (user) => set({ user }),
  setOnboarded: (value) => set({ isOnboarded: value }),
}));
