type FileType = "text" | "json";

const FILE_CONFIG: Record<FileType, { mime: string; extension: string }> = {
  text: { mime: "text/plain", extension: "txt" },
  json: { mime: "application/json", extension: "json" },
};

export const saveFile = async (fileName: string, data: string, type: FileType): Promise<void> => {
  const { mime, extension } = FILE_CONFIG[type];
  const blob = new Blob([data], { type: mime });
  const name = `${fileName}.${extension}`;

  if ((window as any).navigator?.msSaveBlob) {
    // IE fallback
    (window as any).navigator.msSaveBlob(blob, name);
    return;
  }

  const link = document.createElement("a");
  const url = window.URL.createObjectURL(blob);
  link.href = url;
  link.setAttribute("download", name);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
