import { FC, memo, useState } from "react";
import { Td } from "baseComponents/Td";
import useTranslate from "services/translate/useTranslate";
import { useCreatureRowSelector } from "./selectors";
import { ClickableTr } from "baseComponents/ClickableTr";
import { useActions } from "store/selectors";
import { Checkbox } from "baseComponents/Checkbox";
import { UnitActions } from "components/UnitActions";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";
import { UnitsListDescription } from "commonComponents/UnitsListDescription";
import styled from "@emotion/styled";
import { Tag } from "baseComponents/Tag";

const FirstTr = styled(ClickableTr)<{ isNotFirstRow: boolean }>(
  ({ theme, isNotFirstRow }) => `
  ${isNotFirstRow ? `border-top: 1px solid ${theme.palette.divider};` : ""}
`,
);

const Tags = styled.div`
  ${({ theme }) => theme.styles.mediumRowGrid};
`;

interface TProps {
  id: string;
  isNotFirstRow: boolean;
}

export const CreatureRow: FC<TProps> = withErrorBoundary(
  memo(({ id, isNotFirstRow }) => {
    const { translate } = useTranslate();
    const creatureRow = useCreatureRowSelector(id);
    const { selectUnit, addToScene, removeFromScene } = useActions();
    const [hover, setHover] = useState(false);

    return (
      <>
        <FirstTr
          isNotFirstRow={isNotFirstRow}
          isSelected={creatureRow.isSelected}
          onClick={() => selectUnit(creatureRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Переключатель участия в сцене */}
          <Td rowSpan={2}>
            <Checkbox
              checked={creatureRow.isOnScene}
              onClick={(ev) => {
                ev.stopPropagation();
              }}
              onChange={(checked) => {
                checked ? addToScene(id) : removeFromScene(id);
              }}
            />
          </Td>

          {/* Имя персонажа */}
          <Td>{creatureRow.name}</Td>

          {/* Имя игрока или амплуа */}
          <Td>{creatureRow.player?.trim() || creatureRow.role}</Td>

          {/* Тип персонажа */}
          <Td>{creatureRow.animalSpecies?.trim() || translate("unitTypes.creature")}</Td>

          {/* Описание */}
          <Td rowSpan={2}>
            <UnitsListDescription>{creatureRow.notes}</UnitsListDescription>
          </Td>

          {/* Ресурсы персонажа */}
          <Td rowSpan={2}>
            {`${translate("resources.health")}: ${creatureRow.maxHealth - creatureRow.bodyWounds.length}/${creatureRow.maxHealth},`}
            <> </>
            {`${translate("resources.willpower")}: ${creatureRow.willpower},`}
          </Td>

          {/* Кнопки */}
          <Td rowSpan={2}>
            {/* Действия над персонажем */}
            <UnitActions unitId={id} />
          </Td>
        </FirstTr>
        <ClickableTr
          isSelected={creatureRow.isSelected}
          onClick={() => selectUnit(creatureRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Группы */}
          <Td colSpan={3}>
            <Tags>
              {creatureRow.groups.map((group) => (
                <Tag key={group}>{group}</Tag>
              ))}
            </Tags>
          </Td>
        </ClickableTr>
      </>
    );
  }),
);
