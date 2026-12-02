import { FC, HTMLAttributes, useState } from "react";
import styled from "@emotion/styled";
import { Header, TTabs } from "./Header";
import { AllUnitsList } from "components/AllUnitsList";
import { SceneUnitsList } from "components/SceneUnitsList";
import { Details } from "components/Details";

const PageRoot = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const HeaderRoot = styled(Header)`
  flex: none;
  padding: 8px;
  background-color: ${({ theme }) => theme.palette.surface};
`;

const ContentRoot = styled.div`
  flex: 1;
  overflow: auto;
  padding: 8px;
`;

interface TProps extends HTMLAttributes<HTMLDivElement> {}

export const Page: FC<TProps> = () => {
  const [tab, setTab] = useState<TTabs>("allUnits");
  return (
    <PageRoot>
      <HeaderRoot selectedTab={tab} onTabChange={(tab) => setTab(tab)} />
      <ContentRoot>
        {tab === "allUnits" && <AllUnitsList />}
        {tab === "sceneUnits" && <SceneUnitsList />}
      </ContentRoot>
      <Details />
    </PageRoot>
  );
};
