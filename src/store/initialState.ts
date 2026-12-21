import { clanNames } from "domain/Clan";
import { UnitType, unitTypes } from "domain/UnitType";
import { TState } from "./types";

export const initialState: TState = {
  units: {},
  sceneUnits: [],
  selectedUnitId: null,
  groups: [],
  unitsFilter: {
    unitsTypes: unitTypes.filter(
      (type): type is Exclude<UnitType, "kindred"> => type !== "kindred",
    ),
    clans: [...clanNames],
    groups: [null],
  },
};
