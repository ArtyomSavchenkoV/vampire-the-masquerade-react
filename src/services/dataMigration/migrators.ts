import { TState } from "store/types";
import { initialState } from "store/initialState";
import { SavedData as SavedData0 } from "domain/savedDataVersions/0";
import { migrateFrom0To1, SavedData as SavedData1 } from "domain/savedDataVersions/1";
import { migrateFrom1To2, SavedData as SavedData2 } from "domain/savedDataVersions/2";
import { migrateFrom2To3, SavedData as SavedData3 } from "domain/savedDataVersions/3";
import { migrateFrom3To4, SavedData as SavedData4 } from "domain/savedDataVersions/4";
import { migrateFrom4To5, SavedData as SavedData5 } from "domain/savedDataVersions/5";
import { migrateFrom5To6, TSavedData as TSavedData6 } from "domain/savedDataVersions/6";

/**
 * Миграторы версий сохранённых данных.
 * Каждый ключ — версия файла, значение — набор функций для преобразования.
 */
export const dataMigrators = {
  "0": {
    toStore: (savedData: SavedData0): TState =>
      dataMigrators["1"].toStore(migrateFrom0To1(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "1": {
    toStore: (savedData: SavedData1): TState =>
      dataMigrators["2"].toStore(migrateFrom1To2(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "2": {
    toStore: (savedData: SavedData2): TState =>
      dataMigrators["3"].toStore(migrateFrom2To3(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "3": {
    toStore: (savedData: SavedData3): TState =>
      dataMigrators["4"].toStore(migrateFrom3To4(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "4": {
    toStore: (savedData: SavedData4): TState =>
      dataMigrators["5"].toStore(migrateFrom4To5(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "5": {
    toStore: (savedData: SavedData5): TState =>
      dataMigrators["6"].toStore(migrateFrom5To6(savedData)),
    serializeToSave: null, // Старые версии не могут быть сохранены
  },
  "6": {
    toStore: ({ version: _, ...savedData }: TSavedData6): TState => {
      return {
        ...initialState,
        ...savedData,
      };
    },
    serializeToSave: (state: TState): TSavedData6 => ({
      version: 6,
      units: state.units,
      groups: state.groups,
    }),
  },
} as const;

/**
 * Поддерживаемые версии
 */
type SupportedVersion = keyof typeof dataMigrators;

/*
 * Текущая версия
 */
export const currentVersion: SupportedVersion = "6";

/**
 * Функция сериализации актуального стора в формат сохранения.
 * Гарантированно возвращает формат последней версии.
 */
export const serializeToSave = dataMigrators[currentVersion].serializeToSave;

/**
 * Функция сериализации данных из сохранения в актуальный стор.
 */
export const serializeFromSave = (data: any): TState => {
  const dataVersion = detectVersion(data);
  const migratedData = dataMigrators[dataVersion].toStore(data);
  return {
    ...migratedData,
    unitsFilter: {
      ...migratedData.unitsFilter,
      // Задаём фильтрам начальное значение: без групп (null) и все группы
      groups: [null, ...migratedData.groups],
    },
  };
};

/**
 * Определяет версию данных, прочитанных из файла.
 * Возвращает ключ из dataMigrators.
 */
function isSavedDataWithVersion(data: unknown): data is { version: number } {
  return (
    typeof data === "object" &&
    data !== null &&
    "version" in data &&
    typeof (data as any).version === "number"
  );
}

export const detectVersion = (savedData: unknown): SupportedVersion => {
  if (!isSavedDataWithVersion(savedData)) {
    // Если нет поля version — считаем это самой старой версией
    return "0";
  }

  const versionKey = String(savedData.version);
  if (versionKey in dataMigrators) {
    return versionKey as SupportedVersion;
  }

  throw new Error(`Unsupported save version: ${versionKey}`);
};
