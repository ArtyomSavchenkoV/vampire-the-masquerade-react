import { IconButton } from "baseComponents/IconButton";
import { MenuIcon } from "icons/MenuIcon";
import { ComponentProps, FC, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { DialogWindow } from "baseComponents/DialogWindow";
import { Dialog } from "baseComponents/Dialog";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";
import useTheme from "services/theme/useTheme";
import { useActions } from "store/selectors";
import OpenFileButton from "commonComponents/OpenFileButton";
import { SaveFileButton } from "commonComponents/SaveFileButton";
import { OpenIcon } from "icons/OpenIcon";
import { serializeFromSave } from "services/dataMigration/migrators";
import { SaveIcon } from "icons/SaveIcon";
import styled from "@emotion/styled";

const Root = styled.div({
  fontSize: "1.5em",
  display: "flex",
  gap: "0.5em",
  justifyContent: "center",
  flexWrap: "wrap",
  "&>*": {
    width: "2em",
    height: "2em",
  },
});

interface TProps extends Omit<ComponentProps<typeof IconButton>, "children"> {}
export const Menu: FC<TProps> = withErrorBoundary(({ onClick, ...props }) => {
  const { translate } = useTranslate();
  const [open, setOpen] = useState(false);
  const { setStoreState } = useActions();
  const { themeName, toggleTheme } = useTheme();

  return (
    <>
      <IconButton
        onClick={(ev) => {
          onClick?.(ev);
          setOpen(true);
        }}
        {...props}
      >
        <MenuIcon />
      </IconButton>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogWindow size="sm" onClose={() => setOpen(false)} title={translate("menu.title")}>
          <Root>
            {/* открыть */}
            <OpenFileButton
              onFileOpen={(content) => {
                if (typeof content === "string") {
                  const data = JSON.parse(content);
                  setStoreState(serializeFromSave(data));
                } else {
                  throw new Error("Не верный формат файла");
                }
              }}
            >
              <OpenIcon />
            </OpenFileButton>

            {/* Сохранить */}
            <SaveFileButton>
              <SaveIcon />
            </SaveFileButton>

            {/* Переключатель варианта палитры темы */}
            <IconButton onClick={toggleTheme}>{themeName === "light" ? "☀️" : "🌙"}</IconButton>
          </Root>
        </DialogWindow>
      </Dialog>
    </>
  );
});
