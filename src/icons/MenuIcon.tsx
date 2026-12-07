import { ComponentProps, FC } from "react";
import { InlineIcon } from "./InlineIcon";

interface TProps extends Omit<ComponentProps<typeof InlineIcon>, "children"> {}
export const MenuIcon: FC<TProps> = ({ ...props }) => {
  return (
    <InlineIcon {...props}>
      <path
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        fillRule="evenodd"
        clipRule="evenodd"
        d="
          M5 6 H19
          M5 12 H19
          M5 18 H19
        "
      />
    </InlineIcon>
  );
};
