import { ClanName } from "domain/Clan";
import { Creature } from "domain/creature/Creature";
import { Ghoul } from "domain/ghoul/Ghoul";
import { TGroup } from "domain/TGroup";
import { HealEvent, WoundEvent } from "domain/Health";
import { Human } from "domain/human/Human";
import { AwakeningEvent } from "domain/kindred/Health";
import { Kindred } from "domain/kindred/Kindred";
import { UnitType } from "domain/UnitType";

/**
 * Модель метаданных участника
 */
type StoreUnitEntry<Type extends UnitType, Unit extends Object> = {
  /** Тип участника */
  type: Type;
  /** Модель данных участника */
  unit: Unit;
  /** Группы */
  groups: TGroup[];
  /** Заметки */
  notes: string;
};

/**
 * Объединённый тип для всех типов игровых сущностей (юнитов) в сцене.
 * Позволяет хранить Kindred, Human и Creature в единой структуре с явным указанием типа.
 */
export type CommonUnitEntry =
  /** Сородич (вампир) — основная игровая роль в V20 */
  | StoreUnitEntry<"kindred", Kindred>
  /** Человек — второстепенные персонажи, NPC без сверхъестественных сил */
  | StoreUnitEntry<"ghoul", Ghoul>
  /** Человек — второстепенные персонажи, NPC без сверхъестественных сил */
  | StoreUnitEntry<"human", Human>
  /** Существо — животные, монстры и прочие не‑разумные или иные сущности (например, медведь, крыса) */
  | StoreUnitEntry<"creature", Creature>;

type UnitsFilter = {
  /** Типы участников, кроме сородичей */
  unitsTypes: Exclude<UnitType, "kindred">[];
  /** Кланы сородичей */
  clans: ClanName[];
  /** Группы (null - показывать тех, кто без групп) */
  groups: (TGroup | null)[];
};

export type TUnitId = string;

/**
 * Состояние стора для управления юнитами в сцене.
 */
export interface TState {
  /** База всех зарегистрированных юнитов, проиндексированная по ID */
  units: Record<TUnitId, CommonUnitEntry>;
  /** Список ID юнитов, участвующих в текущей сцене */
  sceneUnits: { id: TUnitId; initiative: number | null }[];
  /** ID юнита, который сейчас выбран (отображается в карточке персонажа) */
  selectedUnitId: TUnitId | null;
  /** Группы */
  groups: TGroup[];
  /** Фильтр списка всех участников */
  unitsFilter: UnitsFilter;
}

/**
 * Набор экшенов для изменения состояния стора.
 */
export interface Actions {
  /** Сброс стора */
  setStoreState: (state: TState) => void;
  /** Перезаписывает юниты новым объектом */
  changeUnits: (units: Record<TUnitId, CommonUnitEntry>) => void;
  /** Добавляет юнита в хранилище по уникальному ID */
  addUnit: (id: TUnitId, entry: CommonUnitEntry) => void;
  /** Удаляет юнита из хранилища и очищает связанные данные (сцена, фокус) */
  removeUnit: (id: TUnitId) => void;

  // Группы
  /** Добавить группу */
  addGroup: (group: TGroup) => void;
  /** Удалить группу */
  removeGroup: (group: TGroup) => void;
  /** Присоединиться к существующей группе */
  joinToGroup: (unitId: TUnitId, group: TGroup) => void;
  /** Покинуть группу */
  leaveFromGroup: (unitId: TUnitId, group: TGroup) => void;

  /** Задать фильтр списка всех участников */
  setUnitsFilter: (unitsFilter: UnitsFilter) => void;
  /** Изменяет заметки */
  editNotes: (id: TUnitId, notes: string) => void;
  /** Изменяет юнита в хранилище по уникальному ID */
  editKindred: (id: TUnitId, unit: Kindred) => void;
  editGhoul: (id: TUnitId, unit: Ghoul) => void;
  editHuman: (id: TUnitId, unit: Human) => void;
  editCreature: (id: TUnitId, unit: Creature) => void;
  /** Изменяет здоровье персонажа */
  changeHealth: (
    unitId: TUnitId,
    event: AwakeningEvent | HealEvent | WoundEvent,
    description: string,
  ) => void;

  // Сцена: управление списком участников сцены
  /** Добавляет юнита в сцену (если его там ещё нет) */
  addToScene: (id: TUnitId) => void;
  /** Удаляет юнита из сцены */
  removeFromScene: (id: TUnitId) => void;
  /** Задать инициативу */
  setInitiative: (props: { id: TUnitId; initiative: number | null }) => void;
  /** Сортирует участников по инициативе */
  sortSceneByInitiative: () => void;

  // Управление отображаемой карточкой персонажа
  /** Выбирает или снимает выбор персонажа */
  selectUnit: (id: TUnitId | null) => void;
}

/**
 * Полный интерфейс стора: состояние плюс набор экшенов.
 */
export interface Store extends TState {
  actions: Actions;
}
