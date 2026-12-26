import styled from "@emotion/styled";
import { colorMix } from "utils/styles/colorMix";

export const Tag = styled.div`
  display: inline;
  background-color: ${({ theme }) => colorMix(theme.palette.shift, "transparent", 92)};
  color: ${({ theme }) => theme.palette.buttonText};
  padding: 0.25em 0.5em;
  border-radius: 4px;
`;
