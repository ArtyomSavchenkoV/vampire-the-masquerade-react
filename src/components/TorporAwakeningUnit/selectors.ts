import { getKinderedHealthLevel } from "domain/kindred/Health";
import { useMemo } from "react";
import { useCalculatedKindredSelector, useUnitSelector } from "store/selectors";

export const useTorporAwakeningUnitSelector = (unitId: string) => {
  const unitMeta = useUnitSelector(unitId);
  const calculatedKindred = useCalculatedKindredSelector(unitId);

  if (!unitMeta) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedKindred) {
    throw new Error("selector error: data is null");
  }

  const name = unitMeta.unit.name;
  const player = unitMeta.unit.player;
  const healthLevel = getKinderedHealthLevel(calculatedKindred.bodyWounds);

  return useMemo(
    () => ({
      name,
      player,
      healthLevel,
    }),
    [name, player, healthLevel],
  );
};
