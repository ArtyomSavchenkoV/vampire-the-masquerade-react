import styled from "@emotion/styled";
import { useGetElementFontSize } from "hooks/useGetElementFontSize";
import { useOnElementResize } from "hooks/useOnElementResize";
import { FC, HTMLAttributes, ReactNode, useRef, useState } from "react";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

const Root = styled.div<{
  isSmallElement: boolean;
  gridTemplateColumnsOnNormal?: string;
}>(({ isSmallElement, gridTemplateColumnsOnNormal }) => ({
  gap: 4,
  overflowWrap: "anywhere",
  ...(isSmallElement
    ? {}
    : {
        display: "grid",
        gridTemplateColumns:
          gridTemplateColumnsOnNormal || "minmax(5em, 1fr) 1fr",
      }),
}));

const Title = styled.div`
  position: relative;
  display: flex;
  align-items: start;
  padding-right: 0.7em;
`;

const Div = styled.div`
  position: relative;
  display: flex;
  align-items: start;
`;

const Line = styled.div`
  position: absolute;
  width: 100%;
  height: 1em;
  flex: 1;
  border-bottom: 1px dashed ${({ theme }) => theme.palette.divider};
`;

interface IProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  children?: ReactNode;
  smallSizeEm?: number;
  gridTemplateColumnsOnNormal?: string;
}
export const TitleText: FC<IProps> = withErrorBoundary(
  ({ title, children, smallSizeEm, gridTemplateColumnsOnNormal, ...props }) => {
    const [isSmallElement, setIsSmallElement] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const getElementFontSize = useGetElementFontSize(ref);
    useOnElementResize({
      elementRef: ref,
      onResize: (size) => {
        setIsSmallElement(
          size.width < (smallSizeEm ?? 12) * getElementFontSize(),
        );
      },
    });

    return (
      <Root
        ref={ref}
        gridTemplateColumnsOnNormal={gridTemplateColumnsOnNormal}
        isSmallElement={isSmallElement}
        {...props}
      >
        <Title>
          {title}
          {!isSmallElement && <Line />}
        </Title>
        <Div>{children}</Div>
      </Root>
    );
  },
);
