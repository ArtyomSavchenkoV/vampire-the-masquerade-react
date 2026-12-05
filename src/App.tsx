import { Landing } from "components/Landing";
import LocalizeProvider from "services/translate/TranslateProvider";
import { ThemeProvider } from "services/theme/ThemeProvider";
import { GlobalThemeStyles } from "baseComponents/GlobalThemeStyles";
import { useBackButton } from "hooks/useBackButton";

export const App = () => {
  useBackButton(() => {
    console.log("Нажата системная кнопка «Назад» на главном экране");
  });
  return (
    <ThemeProvider>
      <LocalizeProvider>
        <GlobalThemeStyles />
        <Landing />
      </LocalizeProvider>
    </ThemeProvider>
  );
};
