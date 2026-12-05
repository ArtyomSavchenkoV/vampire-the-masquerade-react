import { useMemo } from "react";
import { useCalculatedUnitSelector, useUnitSelector } from "store/selectors";

export const useDamageUnitSelector = (unitId: string) => {
  const unitMeta = useUnitSelector(unitId);
  const calculated = useCalculatedUnitSelector(unitId);

  if (!unitMeta) {
    throw new Error("selector error: data is null");
  }
  if (!calculated) {
    throw new Error("selector error: data is null");
  }

  const name = unitMeta.unit.name;
  const player = unitMeta.unit.player;
  const staminaChecks = unitMeta.unit.unitFeatures.staminaChecks ?? null;
  const damageToWoundMap = unitMeta.unit.unitFeatures.damageToWoundMap;
  const stamina = calculated.attributes.stamina ?? null;
  const absorptionDice = calculated.absorptionDice ?? null;
  const woundMultipliers = calculated.woundMultipliers ?? null;

  return useMemo(
    () => ({
      name,
      player,
      staminaChecks,
      stamina,
      absorptionDice,
      woundMultipliers,
      damageToWoundMap,
    }),
    [name, player, staminaChecks, stamina, absorptionDice, woundMultipliers, damageToWoundMap],
  );
};
