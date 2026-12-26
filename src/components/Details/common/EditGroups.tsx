import styled from "@emotion/styled";
import { Button } from "baseComponents/Button";
import { Card } from "baseComponents/Card";
import { DialogButton } from "baseComponents/DialogButton";
import { IconButton } from "baseComponents/IconButton";
import { TitleText } from "baseComponents/TitleText";
import { Groups } from "commonComponents/Groups";
import TrashBinIcon from "icons/TrashBinIcon";
import { FC } from "react";
import useTranslate from "services/translate/useTranslate";
import { useActions, useGroupsSelector, useUnitGroupsSelector } from "store/selectors";
import { TUnitId } from "store/types";

const GroupsList = styled(Card)`
  ${({ theme }) => theme.styles.smallGrid}
`;

const TrashButton = styled(IconButton)`
  font-size: 0.8em;
`;

interface TProps {
  unitId: TUnitId;
}
export const EditGroups: FC<TProps> = ({ unitId }) => {
  const { translate } = useTranslate();
  const groups = useGroupsSelector();
  const unitGroups = useUnitGroupsSelector(unitId) || [];
  const { joinToGroup, leaveFromGroup } = useActions();

  return (
    <>
      {/* Список групп участника */}
      <GroupsList>
        {unitGroups.map((group) => (
          <TitleText key={group} title={group}>
            <TrashButton onClick={() => leaveFromGroup(unitId, group)}>
              <TrashBinIcon />
            </TrashButton>
          </TitleText>
        ))}
      </GroupsList>

      {/* Кнопка присоединения к группам */}
      <DialogButton
        title={translate("details.joinToGroup")}
        buttonContent={translate("details.joinToGroup")}
      >
        {/* Список доступных групп */}
        <GroupsList>
          {groups
            .filter((group) => !unitGroups.includes(group))
            .map((group) => (
              <Button key={group} onClick={() => joinToGroup(unitId, group)}>
                {group}
              </Button>
            ))}
        </GroupsList>

        {/* Кнопка редактирования базы групп */}
        <DialogButton
          title={translate("groups.manageGroups")}
          buttonContent={translate("groups.manageGroups")}
        >
          <Groups />
        </DialogButton>
      </DialogButton>
    </>
  );
};
