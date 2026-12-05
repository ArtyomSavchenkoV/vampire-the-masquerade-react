import { useMemo } from "react";
import {
  useCreatureSelector,
  useGhoulSelector,
  useHumanSelector,
  useKindredSelector,
  useUnitSelector,
} from "store/selectors";

export const useEditUnitSelector = (id: string) => {
  const unit = useUnitSelector(id);
  if (!unit) {
    throw new Error("selector error: data is null");
  }
  const unitType = unit.type;
  return useMemo(
    () => ({
      unitType,
    }),
    [unitType],
  );
};

export const useEditCreatureWindowSelector = (id: string) => {
  const unit = useCreatureSelector(id);
  if (!unit) {
    throw new Error("selector error: data is null");
  }
  return useMemo(
    () => ({
      unit,
    }),
    [unit],
  );
};

export const useEditGhoulWindowSelector = (id: string) => {
  const unit = useGhoulSelector(id);
  if (!unit) {
    throw new Error("selector error: data is null");
  }
  return useMemo(
    () => ({
      unit,
    }),
    [unit],
  );
};

export const useEditHumanWindowSelector = (id: string) => {
  const unit = useHumanSelector(id);
  if (!unit) {
    throw new Error("selector error: data is null");
  }
  return useMemo(
    () => ({
      unit,
    }),
    [unit],
  );
};

export const useEditKindredWindowSelector = (id: string) => {
  const unit = useKindredSelector(id);
  if (!unit) {
    throw new Error("selector error: data is null");
  }
  return useMemo(
    () => ({
      unit,
    }),
    [unit],
  );
};
