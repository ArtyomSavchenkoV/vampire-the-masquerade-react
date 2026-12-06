import styled from "@emotion/styled";
import { Button } from "baseComponents/Button";
import { Tabs } from "baseComponents/Tabs";
import { DeleteUnit } from "components/DeleteUnit";
import { EditUnit } from "components/EditUnit";
import { FC, ReactNode } from "react";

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
  tabs: ReactNode;
  onClose: () => void;
}

export const Header: FC<TProps> = ({ unitId, name, player, type, tabs, onClose }) => {
  return (
    <Root>
      <Title>{name}</Title>
      <CloseButton onClick={onClose}>x</CloseButton>
      <SubTitle>
        {/* Изменить персонажа */}
        <EditUnit unitId={unitId} />
        {/* Удалить персонажа */}
        <DeleteUnit unitId={unitId} />
        {type}
        {player ? ` (${player})` : null}
      </SubTitle>
      <Tabs>{tabs}</Tabs>
    </Root>
  );
};
