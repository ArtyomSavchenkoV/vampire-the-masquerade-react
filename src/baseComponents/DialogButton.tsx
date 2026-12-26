import { ComponentProps, FC, ReactNode, useState } from "react";
import { Button } from "../baseComponents/Button";
import { Dialog } from "./Dialog";
import { DialogWindow } from "./DialogWindow";

interface TProps extends Omit<ComponentProps<typeof Button>, "title"> {
  ButtonComponent?: FC<ComponentProps<typeof Button>>;
  buttonContent: ReactNode;
  disableBackdropClick?: boolean;
  title: ReactNode;
}

export const DialogButton: FC<TProps> = ({
  onClick,
  disableBackdropClick,
  title,
  disabled,
  ButtonComponent,
  buttonContent,
  children,
  ...props
}) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      {!ButtonComponent && (
        <Button
          onClick={(ev) => {
            onClick?.(ev);
            !disabled && setOpen(true);
          }}
          disabled={disabled}
          {...props}
        >
          {buttonContent}
        </Button>
      )}
      {ButtonComponent && (
        <ButtonComponent
          onClick={(ev) => {
            onClick?.(ev);
            !disabled && setOpen(true);
          }}
          disabled={disabled}
          {...props}
        >
          {buttonContent}
        </ButtonComponent>
      )}
      <Dialog onClose={() => !disableBackdropClick && setOpen(false)} open={open}>
        <DialogWindow size="sm" title={title} onClose={() => setOpen(false)}>
          {children}
        </DialogWindow>
      </Dialog>
    </>
  );
};
