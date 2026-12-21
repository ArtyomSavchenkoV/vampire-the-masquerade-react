import type { PersistOptions, PersistStorage } from "zustand/middleware";
import type { Store, TState } from "./types";
import type { TLocalStorageKey } from "localStorage";
import { serializeToSave, serializeFromSave } from "services/dataMigration/migrators";
import { useStorageErrorStore } from "store/storageErrorStore";

const STORAGE_KEY: TLocalStorageKey = "store";
const STORAGE_VERSION = 1;

/*
 * Различение ошибок: переполнение или общий сбой
 */
export const getStorageErrorMessage = (kind: "read" | "write", error: unknown): string => {
  const isQuota =
    error instanceof DOMException &&
    (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED");

  if (isQuota) {
    return "Хранилище переполнено — изменения не сохранятся";
  }

  return kind === "read"
    ? "Сохранение повреждено — до сброса состояния скачайте отчёт, в нём сохранены ваши данные"
    : "Не удалось сохранить данные";
};

type TPersistedState = TState;

const persistStorage: PersistStorage<TPersistedState> = {
  getItem: (name) => {
    const raw = localStorage.getItem(name);
    if (raw === null) return null;

    try {
      return {
        state: serializeFromSave(JSON.parse(raw)),
        version: STORAGE_VERSION,
      };
    } catch (e) {
      console.error("Не удалось прочитать сохранение", e);
      useStorageErrorStore.getState().setError(getStorageErrorMessage("read", e));
      return null;
    }
  },

  setItem: (name, value) => {
    try {
      localStorage.setItem(name, JSON.stringify(serializeToSave(value.state)));
    } catch (e) {
      console.error("Не удалось записать сохранение", e);
      useStorageErrorStore.getState().setError(getStorageErrorMessage("write", e));
    }
  },

  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch (e) {
      console.error("Не удалось удалить сохранение", e);
      useStorageErrorStore.getState().setError(getStorageErrorMessage("write", e));
    }
  },
};

export const persistOptions: PersistOptions<Store, TPersistedState> = {
  name: STORAGE_KEY,
  version: STORAGE_VERSION,
  storage: persistStorage,

  partialize: (state) => {
    const { actions, ...data } = state;
    return data;
  },

  onRehydrateStorage: () => (state, error) => {
    if (error) {
      console.error("Не удалось восстановить стор", error);
      useStorageErrorStore.getState().setError(getStorageErrorMessage("read", error));
    }
  },
};
