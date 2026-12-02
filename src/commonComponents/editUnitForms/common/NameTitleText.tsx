import { ComponentProps, FC } from "react";
import styled from "@emotion/styled";
import { TitleText as BaseTitleText } from "commonComponents/TitleText";

const Root = styled(BaseTitleText)`
  font-size: 2em;
`;

interface IProps extends ComponentProps<typeof BaseTitleText> {}
export const NameTitleText: FC<IProps> = ({ ...props }) => {
  return (
    <Root
      {...props}
      gridTemplateColumnsOnNormal="minmax(3.1em, 1fr) 1.7fr"
      smallSizeEm={11}
    />
  );
};
