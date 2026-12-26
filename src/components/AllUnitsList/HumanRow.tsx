import { FC, memo, useState } from "react";
import { Td } from "baseComponents/Td";
import useTranslate from "services/translate/useTranslate";
import { useActions } from "store/selectors";
import { useHumanRowSelector } from "./selectors";
import { ClickableTr } from "baseComponents/ClickableTr";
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

export const HumanRow: FC<TProps> = withErrorBoundary(
  memo(({ id, isNotFirstRow }) => {
    const { translate } = useTranslate();
    const humanRow = useHumanRowSelector(id);
    const { selectUnit, addToScene, removeFromScene } = useActions();
    const [hover, setHover] = useState(false);

    return (
      <>
        <FirstTr
          isNotFirstRow={isNotFirstRow}
          isSelected={humanRow.isSelected}
          onClick={() => selectUnit(humanRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Переключатель участия в сцене */}
          <Td rowSpan={2}>
            <Checkbox
              checked={humanRow.isOnScene}
              onClick={(ev) => {
                ev.stopPropagation();
              }}
              onChange={(checked) => {
                checked ? addToScene(id) : removeFromScene(id);
              }}
            />
          </Td>

          {/* Имя персонажа */}
          <Td>{humanRow.name}</Td>

          {/* Имя игрока или амплуа */}
          <Td>{humanRow.player?.trim() || humanRow.role}</Td>

          {/* Тип персонажа */}
          <Td>{translate("unitTypes.human")}</Td>

          {/* Описание */}
          <Td rowSpan={2}>
            <UnitsListDescription>{humanRow.notes}</UnitsListDescription>
          </Td>

          {/* Ресурсы персонажа */}
          <Td rowSpan={2}>
            {`${translate("resources.health")}: ${humanRow.maxHealth - humanRow.bodyWounds.length}/${humanRow.maxHealth},`}
            <> </>
            {`${translate("resources.willpower")}: ${humanRow.willpower},`}
          </Td>

          {/* Кнопки */}
          <Td rowSpan={2}>
            {/* Действия над персонажем */}
            <UnitActions unitId={id} />
          </Td>
        </FirstTr>
        <ClickableTr
          isSelected={humanRow.isSelected}
          onClick={() => selectUnit(humanRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Группы */}
          <Td colSpan={3}>
            <Tags>
              {humanRow.groups.map((group) => (
                <Tag key={group}>{group}</Tag>
              ))}
            </Tags>
          </Td>
        </ClickableTr>
      </>
    );
  }),
);
