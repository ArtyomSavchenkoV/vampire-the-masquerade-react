import styled from "@emotion/styled";
import { Button } from "baseComponents/Button";
import { Checkbox } from "baseComponents/Checkbox";
import { Dialog } from "baseComponents/Dialog";
import { DialogWindow } from "baseComponents/DialogWindow";
import { IndeterminateCheckbox } from "baseComponents/IndeterminateCheckbox";
import { clanNames } from "domain/Clan";
import { UnitType, unitTypes } from "domain/UnitType";
import { FC, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { useActions } from "store/selectors";
import { useFilterSelector } from "./selectors";

const Content = styled.div`
  display: flex;
  gap: 8px;
  max-width: 100%;
  max-height: 100%;
  overflow: auto;
`;

const AndDivider = styled.div`
  max-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
`;

const VerticalDivider = styled.div`
  width: 1px;
  height: 100%;
  background: ${({ theme }) => theme.palette.divider};
  margin: 0 calc((1em - 1px) / 2);
`;

const FiltersBlock = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 100%;
  max-width: 100%;
  overflow: auto;
`;

const Group = styled.div`
  margin-left: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 8px;
  border-left: solid 2px ${({ theme }) => theme.palette.divider};
`;

interface TProps {}
export const Filter: FC<TProps> = () => {
  const { translate } = useTranslate();
  const [open, setOpen] = useState(false);
  const { filter, groups } = useFilterSelector();
  const { setUnitsFilter } = useActions();

  const selectedGroups =
    (filter.groups.length === [...groups, null].length && "checked") ||
    (filter.groups.length === 0 && "unchecked") ||
    "indeterminate";

  const availableUnitTypes = unitTypes.filter(
    (type): type is Exclude<UnitType, "kindred"> => type !== "kindred",
  );

  const selectedClans =
    (filter.clans.length === clanNames.length && "checked") ||
    (filter.clans.length === 0 && "unchecked") ||
    "indeterminate";

  const changeSelectedClansHandler = (value: "checked" | "unchecked") => {
    setUnitsFilter({
      ...filter,
      clans: value === "checked" ? [...clanNames] : [],
    });
  };

  const selectedUnits =
    (filter.unitsTypes.length === availableUnitTypes.length &&
      selectedClans === "checked" &&
      "checked") ||
    (filter.unitsTypes.length === 0 && selectedClans === "unchecked" && "unchecked") ||
    "indeterminate";

  const changeSelectedUnitsHandler = (value: "checked" | "unchecked") => {
    setUnitsFilter({
      unitsTypes: value === "checked" ? [...availableUnitTypes] : [],
      clans: value === "checked" ? [...clanNames] : [],
      groups: filter.groups,
    });
  };

  return (
    <>
      {/* Кнопка */}
      <Button onClick={() => setOpen(true)}>
        {translate("allUnitsList.filter")}
        {(selectedUnits !== "checked" || selectedGroups !== "checked") && " ( ! )"}
      </Button>

      {/* Окно */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogWindow
          title={translate("allUnitsList.filter")}
          onClose={() => setOpen(false)}
          size="md"
        >
          <Content>
            {/* Фильтр по группам участников */}
            <FiltersBlock>
              <IndeterminateCheckbox
                value={selectedGroups}
                onChange={(value) => {
                  if (value === "checked") {
                    setUnitsFilter({
                      ...filter,
                      groups: [...groups, null],
                    });
                  } else {
                    setUnitsFilter({
                      ...filter,
                      groups: [],
                    });
                  }
                }}
              >
                {translate("allUnitsList.filterUnitGroupsTotal")}
              </IndeterminateCheckbox>
              <Group>
                <Checkbox
                  onChange={() => {
                    if (filter.groups.includes(null)) {
                      setUnitsFilter({
                        ...filter,
                        groups: filter.groups.filter((filterGroup) => filterGroup !== null),
                      });
                    } else {
                      setUnitsFilter({
                        ...filter,
                        groups: [...filter.groups, null],
                      });
                    }
                  }}
                  checked={filter.groups.includes(null)}
                >
                  {translate("allUnitsList.filterWithoutGroup")}
                </Checkbox>
                {groups.map((group) => (
                  <Checkbox
                    key={group}
                    onChange={() => {
                      if (filter.groups.includes(group)) {
                        setUnitsFilter({
                          ...filter,
                          groups: filter.groups.filter((filterGroup) => filterGroup !== group),
                        });
                      } else {
                        setUnitsFilter({
                          ...filter,
                          groups: [...filter.groups, group],
                        });
                      }
                    }}
                    checked={filter.groups.includes(group)}
                  >
                    {group}
                  </Checkbox>
                ))}
              </Group>
            </FiltersBlock>

            {/* Разделитель-подсказка "и" */}
            <AndDivider>
              <VerticalDivider />
              {translate("allUnitsList.filterAnd")}
              <VerticalDivider />
            </AndDivider>

            {/* Фильтр по типам участников */}
            <FiltersBlock>
              <IndeterminateCheckbox value={selectedUnits} onChange={changeSelectedUnitsHandler}>
                {translate("allUnitsList.filterUnitTypesTotal")}
              </IndeterminateCheckbox>
              <Group>
                {availableUnitTypes.map((type) => (
                  <Checkbox
                    key={type}
                    onChange={() => {
                      if (filter.unitsTypes.includes(type)) {
                        setUnitsFilter({
                          ...filter,
                          unitsTypes: filter.unitsTypes.filter(
                            (filterUnitType) => filterUnitType !== type,
                          ),
                        });
                      } else {
                        setUnitsFilter({
                          ...filter,
                          unitsTypes: [...filter.unitsTypes, type],
                        });
                      }
                    }}
                    checked={filter.unitsTypes.includes(type)}
                  >
                    {translate(`unitTypes.${type}`)}
                  </Checkbox>
                ))}
                <IndeterminateCheckbox value={selectedClans} onChange={changeSelectedClansHandler}>
                  {translate("unitTypes.kindred")}
                </IndeterminateCheckbox>
                <Group>
                  {clanNames.map((clanName) => (
                    <Checkbox
                      key={clanName}
                      onChange={() => {
                        if (filter.clans.includes(clanName)) {
                          setUnitsFilter({
                            ...filter,
                            clans: filter.clans.filter(
                              (filterClanName) => filterClanName !== clanName,
                            ),
                          });
                        } else {
                          setUnitsFilter({
                            ...filter,
                            clans: [...filter.clans, clanName],
                          });
                        }
                      }}
                      checked={filter.clans.includes(clanName)}
                    >
                      {translate(`clanes.${clanName}.name`)}
                    </Checkbox>
                  ))}
                </Group>
              </Group>
            </FiltersBlock>
          </Content>
        </DialogWindow>
      </Dialog>
    </>
  );
};
