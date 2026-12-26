import { useMemo } from "react";
import {
  useCalculatedCreatureSelector,
  useCalculatedGhoulSelector,
  useCalculatedHumanSelector,
  useCalculatedKindredSelector,
  useUnitSelector,
  useFilteredUnitsSelector,
  useUnitsFilterSelector,
  useGroupsSelector,
} from "store/selectors";
import { useStore } from "store/store";

export const useFilterSelector = () => {
  const filter = useUnitsFilterSelector();
  const groups = useGroupsSelector();

  return useMemo(
    () => ({
      filter,
      groups,
    }),
    [filter, groups],
  );
};

export const useAllUnitsSelector = () => {
  const units = useFilteredUnitsSelector();

  return useMemo(
    () =>
      units
        .map((element) => ({
          element,
          hasPlayer: !!element.unitEntry.unit.player?.trim(),
        }))
        .sort((a, b) => Number(b.hasPlayer) - Number(a.hasPlayer))
        .map(({ element }) => ({
          id: element.id,
          type: element.unitEntry.type,
        })),
    [units],
  );
};

export const useKindredRowSelector = (id: string) => {
  const unit = useUnitSelector(id);
  const calculatedKindred = useCalculatedKindredSelector(id);
  const selectedUnitId = useStore((s) => s.selectedUnitId);
  const sceneUnits = useStore((s) => s.sceneUnits);

  if (!unit) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedKindred) {
    throw new Error("selector error: data is null");
  }

  const isSelected = selectedUnitId === id;
  const isOnScene = sceneUnits.some((scene) => scene.id === id);
  const name = calculatedKindred.name;
  const player = calculatedKindred.player;
  const role = calculatedKindred.role;
  const groups = unit.groups;
  const clanName = calculatedKindred.clan.clanName;
  const willpower = calculatedKindred.willpower;
  const bloodPool = calculatedKindred.bloodPool;
  const bodyWounds = calculatedKindred.bodyWounds;
  const notes = unit.notes;

  return useMemo(() => {
    return {
      isSelected,
      isOnScene,
      name,
      player,
      role,
      groups,
      clanName,
      willpower,
      bloodPool,
      bodyWounds,
      notes,
    };
  }, [
    isSelected,
    isOnScene,
    name,
    player,
    role,
    groups,
    clanName,
    willpower,
    bloodPool,
    bodyWounds,
    notes,
  ]);
};

export const useGhoulRowSelector = (id: string) => {
  const unit = useUnitSelector(id);
  const calculatedGhoul = useCalculatedGhoulSelector(id);
  const selectedUnitId = useStore((s) => s.selectedUnitId);
  const sceneUnits = useStore((s) => s.sceneUnits);

  if (!unit) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedGhoul) {
    throw new Error("selector error: data is null");
  }

  const isSelected = selectedUnitId === id;
  const isOnScene = sceneUnits.some((scene) => scene.id === id);
  const name = calculatedGhoul.name;
  const player = calculatedGhoul.player;
  const role = calculatedGhoul.role;
  const groups = unit.groups;
  const willpower = calculatedGhoul.willpower;
  const bloodPool = calculatedGhoul.bloodPool;
  const bodyWounds = calculatedGhoul.bodyWounds;
  const notes = unit.notes;

  return useMemo(() => {
    return {
      isSelected,
      isOnScene,
      name,
      player,
      role,
      groups,
      willpower,
      bloodPool,
      bodyWounds,
      notes,
    };
  }, [isSelected, isOnScene, name, player, role, groups, willpower, bloodPool, bodyWounds, notes]);
};

export const useHumanRowSelector = (id: string) => {
  const unit = useUnitSelector(id);
  const calculatedHuman = useCalculatedHumanSelector(id);
  const selectedUnitId = useStore((s) => s.selectedUnitId);
  const sceneUnits = useStore((s) => s.sceneUnits);

  if (!unit) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedHuman) {
    throw new Error("selector error: data is null");
  }

  const isSelected = selectedUnitId === id;
  const isOnScene = sceneUnits.some((scene) => scene.id === id);
  const name = calculatedHuman.name;
  const player = calculatedHuman.player;
  const role = calculatedHuman.role;
  const groups = unit.groups;
  const willpower = calculatedHuman.willpower;
  const bodyWounds = calculatedHuman.bodyWounds;
  const maxHealth = calculatedHuman.healthLevels.length - 1;
  const notes = unit.notes;

  return useMemo(() => {
    return {
      isSelected,
      isOnScene,
      name,
      player,
      role,
      groups,
      willpower,
      bodyWounds,
      maxHealth,
      notes,
    };
  }, [isSelected, isOnScene, name, player, role, groups, willpower, bodyWounds, maxHealth, notes]);
};

export const useCreatureRowSelector = (id: string) => {
  const unit = useUnitSelector(id);
  const calculatedCreature = useCalculatedCreatureSelector(id);
  const selectedUnitId = useStore((s) => s.selectedUnitId);
  const sceneUnits = useStore((s) => s.sceneUnits);

  if (!unit) {
    throw new Error("selector error: data is null");
  }
  if (!calculatedCreature) {
    throw new Error("selector error: data is null");
  }

  const isSelected = selectedUnitId === id;
  const isOnScene = sceneUnits.some((scene) => scene.id === id);
  const name = calculatedCreature.name;
  const player = calculatedCreature.player;
  const role = calculatedCreature.role;
  const groups = unit.groups;
  const animalSpecies = calculatedCreature.animalSpecies;
  const willpower = calculatedCreature.willpower;
  const bodyWounds = calculatedCreature.bodyWounds;
  const maxHealth = calculatedCreature.healthLevels.length - 1;
  const notes = unit.notes;

  return useMemo(() => {
    return {
      isSelected,
      isOnScene,
      name,
      player,
      role,
      groups,
      animalSpecies,
      willpower,
      bodyWounds,
      maxHealth,
      notes,
    };
  }, [
    isSelected,
    isOnScene,
    name,
    player,
    role,
    groups,
    animalSpecies,
    willpower,
    bodyWounds,
    maxHealth,
    notes,
  ]);
};
