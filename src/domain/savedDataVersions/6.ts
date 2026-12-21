import { mapObject } from "utils/object/mapObject";
import { GetUnitEntry, GetUnitType } from "./3";
import { SavedData as TPrevSavedData } from "./5";

/*
 * Получаем исходные типы
 */
type TPrevUnitEntry = GetUnitEntry<TPrevSavedData>;

type TKindred = GetUnitType<TPrevUnitEntry, "kindred">;
type TGhoul = GetUnitType<TPrevUnitEntry, "ghoul">;
type THuman = GetUnitType<TPrevUnitEntry, "human">;
type TCreature = GetUnitType<TPrevUnitEntry, "creature">;

/*
 * Не изменившиеся типы
 */

/*
 * Изменившиеся типы
 */
type TGroup = string;

// Формируем тип массива Units
type TUnits = Record<
  string,
  | (Omit<TPrevUnitEntry, "type" | "unit"> & {
      type: "kindred";
      unit: TKindred;
      // Новое поле
      groups: TGroup[];
    })
  | (Omit<TPrevUnitEntry, "type" | "unit"> & {
      type: "ghoul";
      unit: TGhoul;
      // Новое поле
      groups: TGroup[];
    })
  | (Omit<TPrevUnitEntry, "type" | "unit"> & {
      type: "human";
      unit: THuman;
      // Новое поле
      groups: TGroup[];
    })
  | (Omit<TPrevUnitEntry, "type" | "unit"> & {
      type: "creature";
      unit: TCreature;
      // Новое поле
      groups: TGroup[];
    })
>;

export type TSavedData = {
  version: 6;
  units: TUnits;
  // Новое поле
  groups: TGroup[];
};

/*
 * Функции миграций
 */
export const migrateFrom5To6 = (savedData: TPrevSavedData): TSavedData => ({
  ...savedData,
  version: 6,
  units: mapObject(savedData.units, (unit) => {
    return {
      ...unit,
      groups: [],
    };
  }),
  groups: [],
});
