import { useMemo } from "react";
import { useCalculatedUnitSelector, useUnitSelector } from "store/selectors";

export const useEditIniciativeSelector = (unitId: string) => {
  const unit = useUnitSelector(unitId);
  const calculatedUnit = useCalculatedUnitSelector(unitId);

  if (!unit) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedUnit) {
    throw new Error("selector error: data is null");
  }

  const name = unit.unit.name;
  const player = unit.unit.player;
  const dexterity = calculatedUnit.attributes.dexterity ?? 0;
  const wits = calculatedUnit.attributes.wits ?? 0;
  const commonDiceBonus = calculatedUnit.commonDiceBonus ?? 0;

  return useMemo(() => {
    return {
      name,
      player,
      dexterity,
      wits,
      commonDiceBonus,
    };
  }, [name, player, dexterity, wits, commonDiceBonus]);
};
