import { IconButton } from "baseComponents/IconButton";
import { ComponentProps, FC } from "react";
import { useStore } from "store/store";
import { formatTimestampForFilename } from "utils/formatTimestampForFilename";
import { serializeToSave } from "services/dataMigration/migrators";
import { saveFile } from "utils/saveFile";

interface TProps extends ComponentProps<typeof IconButton> {}
export const SaveFileButton: FC<TProps> = ({ onClick, ...props }) => {
  const handleSave = async () => {
    try {
      const currentState = useStore.getState();

      const fileData = serializeToSave(currentState);

      const fileName = formatTimestampForFilename();

      saveFile(fileName, JSON.stringify(fileData, null, "\t"), "json");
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
