import { FC } from "react";
import { useDisciplinesSelector } from "./selectors";
import { Disciplines as CommonDisciplines } from "../common/Disciplines";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps {
  unitId: string;
}

export const Disciplines: FC<TProps> = withErrorBoundary(({ unitId }) => {
  const data = useDisciplinesSelector(unitId);
  return (
    <CommonDisciplines
      disciplines={data.disciplines}
      acquiredDisciplines={data.acquiredDisciplines}
    />
  );
});
