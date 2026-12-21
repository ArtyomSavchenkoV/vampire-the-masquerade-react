import styled from "@emotion/styled";

export const Tag = styled.div`
  display: inline;
  background-color: ${({ theme }) => theme.palette.buttonBackground};
  color: ${({ theme }) => theme.palette.buttonText};
  padding: 0.25em 0.5em;
  border-radius: 4px;
`;
