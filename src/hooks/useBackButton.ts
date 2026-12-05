import { useEffect, useRef } from "react";

// Описываем структуру объекта, который мы кладем в history.state
interface AppHistoryState {
  appTrap?: boolean;
}

type BackButtonCallback = (event: PopStateEvent) => void;

export function useBackButton(onBackCallback: BackButtonCallback): void {
  // Храним актуальный колбэк в ref для доступа к свежему состоянию без переподписки
  const callbackRef = useRef<BackButtonCallback>(onBackCallback);
  callbackRef.current = onBackCallback;

  useEffect(() => {
    const currentState = window.history.state as AppHistoryState | null;

    // 1. Создаем фиктивную запись при монтировании (с защитой от двойного вызова в StrictMode)
    if (!currentState?.appTrap) {
      const nextState: AppHistoryState = { appTrap: true };
      window.history.pushState(nextState, "", window.location.href);
    }

    // 2. Обработчик системной кнопки «Назад»
    const handlePopState = (event: PopStateEvent): void => {
      if (callbackRef.current) {
        callbackRef.current(event);
      }

      // 3. Снова добавляем фиктивную запись, чтобы предотвратить выход при следующем нажатии
      const nextState: AppHistoryState = { appTrap: true };
      window.history.pushState(nextState, "", window.location.href);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);
}
