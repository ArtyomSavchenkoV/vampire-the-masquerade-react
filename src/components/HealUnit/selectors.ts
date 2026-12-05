import { useMemo } from "react";
import { useUnitSelector } from "store/selectors";

export const useHealUnitSelector = (unitId: string) => {
  const unitMeta = useUnitSelector(unitId);
  if (!unitMeta) {
    throw new Error("selector error: data is null");
  }
  const name = unitMeta.unit.name;
  const player = unitMeta.unit.player;

  return useMemo(
    () => ({
      name,
      player,
    }),
    [name, player],
  );
};
