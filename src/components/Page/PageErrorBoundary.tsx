import { ReactNode, useEffect, useState } from "react";
import React from "react";
import { ErrorIndicator } from "baseComponents/ErrorIndicator";
import { useActions } from "store/selectors";
import { useStore } from "store/store";
import { Button } from "baseComponents/Button";
import { initialState } from "store/initialState";
import { saveFile } from "utils/saveFile";
import { currentVersion } from "services/dataMigration/migrators";
import { joinStrings } from "utils/string/joinStrings";
import { useStorageErrorStore } from "store/storageErrorStore";

// Возвращает дамп localStorage строкой — сохранением занимается вызывающий код
export const getLocalStorageDump = (): string => {
  const data: Record<string, string> = {};

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key !== null) {
      data[key] = localStorage.getItem(key) ?? "";
    }
  }

  return JSON.stringify(data, null, "\t");
};

interface ErrorBoundaryProps {
  children: ReactNode;
}

export const PageErrorBoundary = ({ children }: ErrorBoundaryProps) => {
  const [error, setError] = useState<Error | null>(null);
  const [errorInfo, setErrorInfo] = useState<React.ErrorInfo | null>(null);
  const [resetCount, setResetCount] = useState(0);
  const actions = useActions();

  const localStorageError = useStorageErrorStore((state) => state.error);

  // Отслеживаем появление ошибки LocalStorage и передаём её в общий механизм
  useEffect(() => {
    if (localStorageError) {
      setError(new Error(localStorageError));
      setErrorInfo({ componentStack: "Ошибка синхронизации с LocalStorage" });
    }
  }, [localStorageError]);

  const handleReset = async () => {
    try {
      const versionReport = `Версия данных: ${currentVersion}`;
      const currentStoreReport = `Данные стора:\n${JSON.stringify(useStore.getState(), null, "\t")}`;
      const localStorageReport = `Данные LS:\n${getLocalStorageDump()}`;
      const componentStackReport = `Стек компонентов:\n${errorInfo?.componentStack}`;
      const saveData = joinStrings(
        "\n//---------------------------------------------------------------------------------------//\n", // Разделитель
        versionReport,
        error?.name,
        error?.message,
        currentStoreReport,
        localStorageReport,
        componentStackReport,
      );
      await saveFile("VTM crash report", saveData, "text");
      actions.setStoreState(initialState);
      setResetCount((count) => count + 1);
      setError(null);
      setErrorInfo(null);
      useStorageErrorStore.getState().setError(null);
    } catch (e) {
      console.error(
        "Ошибка произошла и при попытке сохранения краш-репорта. Видимо всё настолько плохо.",
        e,
      );
    }
  };

  if (error || localStorageError) {
    return (
      <ErrorIndicator>
        <p>Произошла критическая ошибка: {error?.message ?? localStorageError}</p>
        <p>Попробуйте сбросить состояние системы.</p>
        <Button onClick={handleReset}>Сохранить отчёт о падении и сбросить хранилище</Button>
      </ErrorIndicator>
    );
  }

  return (
    <InnerBoundary
      key={resetCount}
      onCatch={(err, info) => {
        setError(err);
        setErrorInfo(info);
      }}
    >
      {children}
    </InnerBoundary>
  );
};

class InnerBoundary extends React.Component<
  { onCatch: (err: Error, info: React.ErrorInfo) => void; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err: Error, info: React.ErrorInfo) {
    this.props.onCatch(err, info);
  }

  render() {
    if (this.state.hasError) {
      return null; // Передаём управление родителю
    }
    return this.props.children;
  }
}
