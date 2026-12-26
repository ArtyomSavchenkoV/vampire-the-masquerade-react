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
import { DialogButton } from "baseComponents/DialogButton";
import { Groups } from "commonComponents/Groups";

const gridAreas = {
  openFileButton: "openFileButton",
  saveFileButton: "saveFileButton",
  toggleThemeButton: "toggleThemeButton",
  groupsButton: "groupsButton",
};

const Root = styled.div({
  fontSize: "1.5em",
  display: "grid",
  gap: "0.5em",
  gridTemplateColumns: "repeat(3, 1fr)",
  gridAutoRows: "2em",
  gridTemplateAreas: `
    "${gridAreas.openFileButton} ${gridAreas.saveFileButton} ${gridAreas.toggleThemeButton}"
    "${gridAreas.groupsButton} ${gridAreas.groupsButton} ${gridAreas.groupsButton}"
  `,
});

const StyledOpenFileButton = styled(OpenFileButton)`
  grid-area: ${gridAreas.openFileButton};
`;

const StyledSaveFileButton = styled(SaveFileButton)`
  grid-area: ${gridAreas.saveFileButton};
`;

const StyledToggleThemeButton = styled(IconButton)`
  grid-area: ${gridAreas.toggleThemeButton};
`;

const StyledGroupsButton = styled(DialogButton)`
  grid-area: ${gridAreas.groupsButton};
`;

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
            <StyledOpenFileButton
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
            </StyledOpenFileButton>

            {/* Сохранить */}
            <StyledSaveFileButton>
              <SaveIcon />
            </StyledSaveFileButton>

            {/* Переключатель варианта палитры темы */}
            <StyledToggleThemeButton onClick={toggleTheme}>
              {themeName === "light" ? "☀️" : "🌙"}
            </StyledToggleThemeButton>

            {/* Группы */}
            <StyledGroupsButton
              title={translate("groups.manageGroups")}
              buttonContent={translate("groups.manageGroups")}
            >
              <Groups />
            </StyledGroupsButton>
          </Root>
        </DialogWindow>
      </Dialog>
    </>
  );
});
