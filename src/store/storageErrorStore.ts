import { create } from "zustand";

interface StorageErrorStore {
  error: string | null;
  setError: (error: string | null) => void;
}

export const useStorageErrorStore = create<StorageErrorStore>()((set) => ({
  error: null,
  setError: (error) => set({ error }),
}));
