import { FC, memo, useState } from "react";
import { Td } from "baseComponents/Td";
import { useGhoulRowSelector } from "./selectors";
import { useActions } from "store/selectors";
import useTranslate from "services/translate/useTranslate";
import { ClickableTr } from "baseComponents/ClickableTr";
import { MAX_HEALTH } from "data/ghoulHealthLevels";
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

export const GhoulRow: FC<TProps> = withErrorBoundary(
  memo(({ id, isNotFirstRow }) => {
    const { translate } = useTranslate();
    const ghoulRow = useGhoulRowSelector(id);
    const { selectUnit, addToScene, removeFromScene } = useActions();
    const [hover, setHover] = useState(false);

    return (
      <>
        <FirstTr
          isNotFirstRow={isNotFirstRow}
          isSelected={ghoulRow.isSelected}
          onClick={() => selectUnit(ghoulRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Переключатель участия в сцене */}
          <Td rowSpan={2}>
            <Checkbox
              checked={ghoulRow.isOnScene}
              onClick={(ev) => {
                ev.stopPropagation();
              }}
              onChange={(checked) => {
                checked ? addToScene(id) : removeFromScene(id);
              }}
            />
          </Td>

          {/* Имя персонажа */}
          <Td>{ghoulRow.name}</Td>

          {/* Имя игрока или амплуа */}
          <Td>{ghoulRow.player?.trim() || ghoulRow.role}</Td>

          {/* Тип персонажа */}
          <Td>{translate("unitTypes.ghoul")}</Td>

          {/* Описание */}
          <Td rowSpan={2}>
            <UnitsListDescription>{ghoulRow.notes}</UnitsListDescription>
          </Td>

          {/* Ресурсы персонажа */}
          <Td rowSpan={2}>
            {`${translate("resources.health")}: ${MAX_HEALTH - ghoulRow.bodyWounds.length}/${MAX_HEALTH},`}
            <> </>
            {`${translate("resources.willpower")}: ${ghoulRow.willpower},`}
            <> </>
            {`${translate("resources.bloodPool")}: ${ghoulRow.bloodPool}`}
          </Td>

          {/* Кнопки */}
          <Td rowSpan={2}>
            {/* Действия над персонажем */}
            <UnitActions unitId={id} />
          </Td>
        </FirstTr>
        <ClickableTr
          isSelected={ghoulRow.isSelected}
          onClick={() => selectUnit(ghoulRow.isSelected ? null : id)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          isHover={hover}
        >
          {/* Группы */}
          <Td colSpan={3}>
            <Tags>
              {ghoulRow.groups.map((group) => (
                <Tag key={group}>{group}</Tag>
              ))}
            </Tags>
          </Td>
        </ClickableTr>
      </>
    );
  }),
);
