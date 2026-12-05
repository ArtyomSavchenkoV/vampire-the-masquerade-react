import { Td } from "baseComponents/Td";
import { FC, memo, useEffect } from "react";
import { useKindredRowSelector } from "./selectors";
import { useActions } from "store/selectors";
import useTranslate from "services/translate/useTranslate";
import { ClickableTr } from "baseComponents/ClickableTr";
import { EditInitiative } from "components/EditInitiative";
import { MAX_HEALTH } from "data/kindredHealthLevels";
import { ButtonsTd } from "commonComponents/ButtonsTd";
import { UnitActions } from "components/UnitActions";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";
import { UnitsListDescription } from "commonComponents/UnitsListDescription";

interface TProps {
  id: string;
}

export const KindredRow: FC<TProps> = withErrorBoundary(
  memo(({ id }) => {
    const { translate } = useTranslate();
    const kindredRow = useKindredRowSelector(id);
    const { selectUnit, setInitiative } = useActions();

    useEffect(() => {
      if (kindredRow.isIncapacitated && kindredRow.initiative != null) {
        setInitiative({ id, initiative: null });
      }
    }, [kindredRow, setInitiative, id]);

    return (
      <ClickableTr
        isSelected={kindredRow.isSelected}
        onClick={() => selectUnit(kindredRow.isSelected ? null : id)}
      >
        {/* Инициатива */}
        <ButtonsTd>
          {!kindredRow.isIncapacitated && (
            <EditInitiative onClick={(ev) => ev.stopPropagation()} unitId={id}>
              {kindredRow.initiative ?? translate("unitRow.initiative")}
            </EditInitiative>
          )}
        </ButtonsTd>

        {/* Имя персонажа */}
        <Td>{kindredRow.name}</Td>

        {/* Имя игрока или амплуа */}
        <Td>{kindredRow.player?.trim() || kindredRow.role}</Td>

        {/* Клан */}
        <Td>{translate(`clanes.${kindredRow.clanName}.name`)}</Td>

        {/* Описание */}
        <Td>
          <UnitsListDescription>{kindredRow.notes}</UnitsListDescription>
        </Td>

        {/* Ресурсы персонажа */}
        <Td>
          {`${translate("resources.health")}: ${MAX_HEALTH - kindredRow.bodyWounds.length}/${MAX_HEALTH},`}
          <> </>
          {`${translate("resources.willpower")}: ${kindredRow.willpower},`}
          <> </>
          {`${translate("resources.bloodPool")}: ${kindredRow.bloodPool}`}
        </Td>

        {/* Кнопки */}
        <ButtonsTd>
          {/* Действия над персонажем */}
          <UnitActions unitId={id} />
        </ButtonsTd>
      </ClickableTr>
    );
  }),
);
