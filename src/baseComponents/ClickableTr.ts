import styled from "@emotion/styled";
import { Tr } from "baseComponents/Tr";
import { colorMix } from "utils/styles/colorMix";

export const ClickableTr = styled(Tr)<{ isSelected: boolean; isHover?: boolean }>(
  ({ isSelected, isHover, theme }) => ({
    backgroundColor: isSelected
      ? colorMix(theme.palette.sapphire, "transparent", 85)
      : "transparent",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    ...(isHover === undefined
      ? {
          ":hover": {
            backgroundColor: isSelected
              ? colorMix(theme.palette.sapphire, "transparent", 75)
              : colorMix("transparent", theme.palette.shift, 10),
          },
        }
      : {}),
    ...(isHover
      ? {
          backgroundColor: isSelected
            ? colorMix(theme.palette.sapphire, "transparent", 75)
            : colorMix("transparent", theme.palette.shift, 10),
        }
      : {}),
  }),
);
