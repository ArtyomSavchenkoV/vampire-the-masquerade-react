import { IconButton } from "baseComponents/IconButton";
import { ComponentProps, FC } from "react";
import { useStore } from "store/store";
import { formatTimestampForFilename } from "utils/formatTimestampForFilename";
import { serializeToSave } from "services/dataMigration/migrators";

interface TProps extends ComponentProps<typeof IconButton> {}
export const SaveFileButton: FC<TProps> = ({ onClick, ...props }) => {
  const handleSave = async () => {
    try {
      // 1. Получаем стейт ровно один раз
      const currentState = useStore.getState();

      // 2. Преобразуем в формат файла — только здесь и только один раз
      const fileData = serializeToSave(currentState);

      const blob = new Blob([JSON.stringify(fileData, null, "\t")], {
        type: "application/json",
      });

      const fileName = `${formatTimestampForFilename()}.json`;

      if ((window as any).navigator?.msSaveBlob) {
        // IE fallback
        (window as any).navigator.msSaveBlob(blob, fileName);
      } else {
        const link = document.createElement("a");
        const url = window.URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Ошибка при сохранении файла", error);
      alert("Не удалось сохранить файл. Проверьте консоль для деталей.");
    }
  };

  return (
    <IconButton
      onClick={(event) => {
        handleSave();
        onClick?.(event);
      }}
      {...props}
    />
  );
};
