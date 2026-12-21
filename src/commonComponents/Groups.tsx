import styled from "@emotion/styled";
import { Card } from "baseComponents/Card";
import { ConfirmingButton } from "baseComponents/ConfirmingButton";
import { IconButton } from "baseComponents/IconButton";
import { Input } from "baseComponents/Input";
import { TGroup } from "domain/TGroup";
import TrashBinIcon from "icons/TrashBinIcon";
import { FC, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { useActions, useGroupsSelector } from "store/selectors";

const Group = styled.div`
  display: grid;
  grid-template-columns: auto 2em;
  gap: 8px;
`;

const RemoveButton = styled(IconButton)`
  font-size: 0.8em;
`;

const GroupsList = styled(Card)`
  ${({ theme }) => theme.styles.smallGrid}
`;

interface TProps {}
export const Groups: FC<TProps> = () => {
  const { translate } = useTranslate();
  const groups = useGroupsSelector();
  const [newGroup, setNewGroup] = useState<TGroup>("");
  const { addGroup, removeGroup } = useActions();

  return (
    <>
      <Group>
        <Input value={newGroup} onChange={(ev) => setNewGroup(ev.target.value)} />
        <IconButton disabled={!newGroup.trim()} onClick={() => newGroup && addGroup(newGroup)}>
          +
        </IconButton>
      </Group>

      <GroupsList>
        {groups.map((group) => (
          <Group key={group}>
            <div>{group}</div>
            <ConfirmingButton
              confirmWindowTitle={translate("groups.deleteGroup")}
              confirmWindowContent={translate("groups.deleteGroupAnswer", { group })}
              onConfirm={() => removeGroup(group)}
              ButtonComponent={RemoveButton}
            >
              <TrashBinIcon />
            </ConfirmingButton>
          </Group>
        ))}
      </GroupsList>
    </>
  );
};
