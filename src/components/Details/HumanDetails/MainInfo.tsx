import { FC } from "react";
import { useMainInfoSelector } from "./selectors";
import { TextArea } from "baseComponents/TextArea";
import useTranslate from "services/translate/useTranslate";
import { useActions } from "store/selectors";
import { MainInfoLayout } from "../common/MainInfoLayout";
import { CardSectionTitle } from "baseComponents/CardSectionTitle";
import { TitleText } from "baseComponents/TitleText";
import { getHumanHealthLevel } from "domain/human/Health";
import { getHealthLevelTranslateKey } from "domain/Health";
import { joinStrings } from "utils/string/joinStrings";
import { HealUnit } from "components/HealUnit";
import { DamageUnit } from "components/DamageUnit";
import { Divider } from "baseComponents/Divider";
import { Wounds } from "../common/Wounds";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps {
  unitId: string;
}

export const MainInfo: FC<TProps> = withErrorBoundary(({ unitId }) => {
  const { translate } = useTranslate();
  const { editNotes } = useActions();
  const data = useMainInfoSelector(unitId);
  const healthLevel = getHumanHealthLevel(data.healthLevels, data.bodyWounds);

  return (
    <MainInfoLayout
      actions={
        <>
          <HealUnit unitId={unitId} disabled={healthLevel.name === "final"} />
          <DamageUnit unitId={unitId} disabled={healthLevel.name === "final"} />
        </>
      }
      health={
        <>
          {/* Здоровье */}
          <TitleText title={translate("details.health")}>
            {`${data.healthLevels.length - data.bodyWounds.length - 1}/${data.healthLevels.length - 1}`}
          </TitleText>
          {/* Наименование уровня здоровья */}
          <TitleText title={translate("details.healthLevel")}>
            {joinStrings(
              " ",
              translate(`health.healthLevels.${getHealthLevelTranslateKey(healthLevel)}`),
              healthLevel.modifiers?.commonDiceBonus &&
                `(${healthLevel.modifiers.commonDiceBonus})`,
            )}
          </TitleText>
          {/* Раны */}
          <CardSectionTitle>{translate("details.wounds")}</CardSectionTitle>
          <Wounds wounds={data.bodyWounds} healthLevels={data.healthLevels} />
        </>
      }
      willpower={
        <>
          {/* Запас воли */}
          <TitleText title={translate("fields.willpower")}>
            {`${data.willpower}/${data.maxWillpower}`}
          </TitleText>
        </>
      }
      effects={
        <>
          {/* Действующие состояния */}
          <CardSectionTitle>{translate("details.states")}</CardSectionTitle>
        </>
      }
      social={
        <>
          {/* Хроника */}
          <TitleText title={translate("fields.chronicle")}>{data.chronicle}</TitleText>
          {/* Разделитель */}
          <Divider />
          {/* Натура */}
          <TitleText title={translate("fields.nature")}>{data.nature}</TitleText>
          {/* Маска */}
          <TitleText title={translate("fields.demeanor")}>{data.demeanor}</TitleText>
          {/* Амплуа */}
          <TitleText title={translate("fields.role")}>{data.role}</TitleText>
        </>
      }
      meritsAndFlaws={
        <>
          {/* Достоинства */}
          <CardSectionTitle>{translate("details.merits")}</CardSectionTitle>
          {data.merits.map((merit) => (
            <div key={merit}>{translate(`merits.${merit}`)}</div>
          ))}
          {/* Недостатки */}
          <CardSectionTitle>{translate("details.flaws")}</CardSectionTitle>
          {data.flaws.map((flaw) => (
            <div key={flaw}>{translate(`flaws.${flaw}`)}</div>
          ))}
        </>
      }
      notes={
        <>
          {/* Заметки */}
          <CardSectionTitle>{translate("details.notes")}</CardSectionTitle>
          <TextArea
            value={data.notes}
            onChange={(ev) => editNotes(unitId, ev.target.value)}
            rows={10}
          />
        </>
      }
    />
  );
});
