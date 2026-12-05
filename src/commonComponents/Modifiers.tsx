import { CardSectionTitle } from "baseComponents/CardSectionTitle";
import { TitleText } from "baseComponents/TitleText";
import { Modifiers as TModifiers } from "domain/Modifiers";
import { FC } from "react";
import useTranslate from "services/translate/useTranslate";
import { getDefinedEntries } from "utils/object/getDefinedEntries";

interface TProps {
  modifiers: TModifiers;
}
export const Modifiers: FC<TProps> = ({ modifiers }) => {
  const { translate } = useTranslate();

  return (
    <>
      {/* Плоские бонусы к атрибутам */}
      {modifiers.attributesModifiers && (
        <>
          <CardSectionTitle>{translate("modifiers.attributesModifiers")}</CardSectionTitle>
          {getDefinedEntries(modifiers.attributesModifiers).map(({ key, value }) => (
            <TitleText key={key} title={translate(`attributes.${key}`)}>
              {value}
            </TitleText>
          ))}
        </>
      )}

      {/* Ограничение максимального значения атрибута */}
      {modifiers.attributesMaxLimit && (
        <>
          <CardSectionTitle>{translate("modifiers.attributesMaxLimit")}</CardSectionTitle>
          {getDefinedEntries(modifiers.attributesMaxLimit).map(({ key, value }) => (
            <TitleText key={key} title={translate(`attributes.${key}`)}>
              {value}
            </TitleText>
          ))}
        </>
      )}

      {/* Плоские бонусы к способностям */}
      {modifiers.abilityModifiers && (
        <>
          <CardSectionTitle>{translate("modifiers.abilityModifiers")}</CardSectionTitle>
          {getDefinedEntries(modifiers.abilityModifiers).map(({ key, value }) => (
            <TitleText key={key} title={translate(`abilities.${key}`)}>
              {value}
            </TitleText>
          ))}
        </>
      )}

      {/* Кубики для поглощения урона */}
      {modifiers.absorptionDice && (
        <>
          <CardSectionTitle>{translate("modifiers.absorptionDice")}</CardSectionTitle>
          {getDefinedEntries(modifiers.absorptionDice).map(({ key, value }) => (
            <TitleText key={key} title={translate(`wounds.${key}`)}>
              {value}
            </TitleText>
          ))}
        </>
      )}

      {/* Множители получения ранений */}
      {modifiers.woundMultipliers && (
        <>
          <CardSectionTitle>{translate("modifiers.woundMultipliers")}</CardSectionTitle>
          {getDefinedEntries(modifiers.woundMultipliers).map(({ key, value }) => (
            <TitleText key={key} title={translate(`wounds.${key}`)}>
              {value}
            </TitleText>
          ))}
        </>
      )}

      {/* Общее изменение количества кубиков при всех бросках. */}
      {modifiers.commonDiceBonus && (
        <>
          <CardSectionTitle>{translate("modifiers.commonDiceBonus")}</CardSectionTitle>
          {modifiers.commonDiceBonus}
        </>
      )}
    </>
  );
};
