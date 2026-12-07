import styled from "@emotion/styled";
import { Card } from "baseComponents/Card";
import { Divider } from "baseComponents/Divider";
import { useOnElementResize } from "hooks/useOnElementResize";
import { FC, HTMLAttributes, ReactNode, useRef, useState } from "react";

const Page = styled.div<{ isInitialSizeGot: boolean }>(
  ({ isInitialSizeGot }) => `
    width: 1000px;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: 16px;
    opacity: ${isInitialSizeGot ? 1 : 0};
    transition: opacity 0.55s ease-in-out;
  `,
);
const Section = styled.div<{ isSmallElement: boolean }>(({ isSmallElement }) => ({
  display: "flex",
  gap: 16,
  ...(isSmallElement ? { width: "100%", flexDirection: "column" } : {}),
}));
const List = styled(Card)<{ isSmallElement: boolean }>(({ isSmallElement }) => ({
  display: "flex",
  gap: 8,
  flexDirection: "column",
  ...(isSmallElement ? {} : { width: "100%" }),
}));

interface TProps extends HTMLAttributes<HTMLDivElement> {
  name: ReactNode;
  player: ReactNode;
  chronicle: ReactNode;
  personality: ReactNode;
  domitor: ReactNode;
  // Характеристики
  physical: ReactNode;
  social: ReactNode;
  mental: ReactNode;
  // Способности
  talents: ReactNode;
  skills: ReactNode;
  knowledges: ReactNode;
  // Преимущества
  disciplines: ReactNode;
  backgrounds: ReactNode;
  mentalStability: ReactNode;
  // Нижний блок
  meritsAndFlaws: ReactNode;
  centerBottom: ReactNode;
  health: ReactNode;
}

export const GhoulLayout: FC<TProps> = ({
  name,
  player,
  chronicle,
  personality,
  domitor,
  physical,
  social,
  mental,
  talents,
  skills,
  knowledges,
  disciplines,
  backgrounds,
  mentalStability,
  meritsAndFlaws,
  centerBottom,
  health,
  ...props
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isSmallElement, setIsSmallElement] = useState(false);
  const isInitialSizeGot = useOnElementResize({
    elementRef: ref,
    onResize: (size) => setIsSmallElement(size.width < 600),
  });
  return (
    <Page ref={ref} isInitialSizeGot={isInitialSizeGot} {...props}>
      <Section isSmallElement={isSmallElement}>
        <List isSmallElement={isSmallElement}>
          {name}
          {player}
          {chronicle}
        </List>
        <List isSmallElement={isSmallElement}>
          {personality}
          <Divider />
          {domitor}
        </List>
      </Section>
      <Section isSmallElement={isSmallElement}>
        <List isSmallElement={isSmallElement}>{physical}</List>
        <List isSmallElement={isSmallElement}>{social}</List>
        <List isSmallElement={isSmallElement}>{mental}</List>
      </Section>
      <Section isSmallElement={isSmallElement}>
        <List isSmallElement={isSmallElement}>{talents}</List>
        <List isSmallElement={isSmallElement}>{skills}</List>
        <List isSmallElement={isSmallElement}>{knowledges}</List>
      </Section>
      <Section isSmallElement={isSmallElement}>
        <List isSmallElement={isSmallElement}>{disciplines}</List>
        <List isSmallElement={isSmallElement}>{backgrounds}</List>
        <List isSmallElement={isSmallElement}>{mentalStability}</List>
      </Section>
      <Section isSmallElement={isSmallElement}>
        <List isSmallElement={isSmallElement}>{meritsAndFlaws}</List>
        <List isSmallElement={isSmallElement}>{centerBottom}</List>
        <List isSmallElement={isSmallElement}>{health}</List>
      </Section>
    </Page>
  );
};
