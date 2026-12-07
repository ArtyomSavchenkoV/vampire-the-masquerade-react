import styled from "@emotion/styled";
import { Button } from "baseComponents/Button";
import { Tab } from "baseComponents/Tab";
import { Dialog } from "baseComponents/Dialog";
import { CreateUnit } from "components/CreateUnit";
import { SaveIcon } from "icons/SaveIcon";
import { HTMLAttributes, FC, useState, memo } from "react";
import useTranslate from "services/translate/useTranslate";
import { useActions } from "store/selectors";
import { Tabs } from "baseComponents/Tabs";
import { Filter as AllUnitsListFilter } from "components/AllUnitsList/Filter";
import { Menu } from "./Menu";
import { SaveFileButton } from "commonComponents/SaveFileButton";

const HeaderRoot = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const PlaceHolder = styled.div`
  width: 100%;
  flex: 1;
`;

const SaveButton = styled(SaveFileButton)`
  width: 30px;
  min-height: 30px;
  font-size: 24px;
`;

const MenuButton = styled(Menu)`
  width: 30px;
  min-height: 30px;
  font-size: 24px;
`;

export type TTabs = "allUnits" | "sceneUnits";

interface TProps extends HTMLAttributes<HTMLDivElement> {
  selectedTab: TTabs;
  onTabChange: (selectedTab: TTabs) => void;
}

export const Header: FC<TProps> = memo(({ selectedTab, onTabChange, ...props }) => {
  const { translate } = useTranslate();
  const { sortSceneByInitiative } = useActions();

  const [isCreateUnitOpen, setIsCreateUnitOpe] = useState(false);

  return (
    <HeaderRoot {...props}>
      <Tabs>
        {/* Все */}
        <Tab
          isSelected={selectedTab === "allUnits"}
          onClick={() => selectedTab !== "allUnits" && onTabChange("allUnits")}
        >
          {translate("header.allUnitsTab")}
        </Tab>

        {/* Сцена */}
        <Tab
          isSelected={selectedTab === "sceneUnits"}
          onClick={() => selectedTab !== "sceneUnits" && onTabChange("sceneUnits")}
        >
          {translate("header.sceneUnitsTab")}
        </Tab>
      </Tabs>

      {/* Фильтр списка всех участников */}
      {selectedTab === "allUnits" && <AllUnitsListFilter />}

      {/* отсортировать по инициативе */}
      {selectedTab === "sceneUnits" && (
        <Button onClick={() => sortSceneByInitiative()}>
          {translate("header.sortSceneByInitiative")}
        </Button>
      )}

      {/* Пространство, отделяющее левую и правую части */}
      <PlaceHolder />

      {/* Создать участника */}
      <Button onClick={() => setIsCreateUnitOpe(true)}>{translate("createUnit.title")}</Button>
      <Dialog open={isCreateUnitOpen}>
        <CreateUnit onClose={() => setIsCreateUnitOpe(false)} />
      </Dialog>

      {/* Сохранить */}
      <SaveButton>
        <SaveIcon />
      </SaveButton>

      {/* Меню */}
      <MenuButton />
    </HeaderRoot>
  );
});
