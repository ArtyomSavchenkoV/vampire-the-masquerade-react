import styled from "@emotion/styled";
import { Button } from "baseComponents/Button";
import { DialogButton } from "baseComponents/DialogButton";
import { IconButton } from "baseComponents/IconButton";
import { Tabs } from "baseComponents/Tabs";
import { DeleteUnit } from "components/DeleteUnit";
import { EditUnit } from "components/EditUnit";
import { MenuIcon } from "icons/MenuIcon";
import { FC, ReactNode } from "react";
import useTranslate from "services/translate/useTranslate";
import { EditGroups } from "./EditGroups";

const Root = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-wrap: wrap;
`;

const Title = styled.div`
  margin-right: 50px;
  font-size: 2em;
`;

const SubTitle = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

const CloseButton = styled(Button)`
  position: absolute;
  top: 16px;
  right: 16px;
  height: 32px;
  width: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface TProps {
  unitId: string;
  name: ReactNode;
  player: ReactNode;
  type: ReactNode;
  groups: ReactNode;
  tabs: ReactNode;
  onClose: () => void;
}

export const Header: FC<TProps> = ({ unitId, name, player, type, groups, tabs, onClose }) => {
  const { translate } = useTranslate();
  return (
    <Root>
      <Title>{name}</Title>
      <CloseButton onClick={onClose}>x</CloseButton>
      <SubTitle>
        <DialogButton
          title={`${translate("details.menu")} ${name}`}
          buttonContent={<MenuIcon />}
          ButtonComponent={IconButton}
        >
          {/* Изменить персонажа */}
          <EditUnit unitId={unitId} />
          {/* Удалить персонажа */}
          <DeleteUnit unitId={unitId} />
          <DialogButton
            title={translate("details.editGroups")}
            buttonContent={translate("details.editGroups")}
          >
            <EditGroups unitId={unitId} />
          </DialogButton>
        </DialogButton>
        {type}
        {player ? ` (${player})` : null}
        {groups}
      </SubTitle>
      <Tabs>{tabs}</Tabs>
    </Root>
  );
};
