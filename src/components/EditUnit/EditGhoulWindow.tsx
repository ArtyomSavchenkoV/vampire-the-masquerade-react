import { Button } from "baseComponents/Button";
import { DialogWindow } from "baseComponents/DialogWindow";
import { ComponentProps, FC, memo, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { EditGhoulForm } from "commonComponents/editUnitForms/EditGhoulForm";
import { useActions } from "store/selectors";
import { Ghoul } from "domain/ghoul/Ghoul";
import { useEditGhoulWindowSelector } from "./selectors";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps extends Omit<ComponentProps<typeof Button>, "onClick" | "children"> {
  ghoulId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditGhoulWindow: FC<TProps> = withErrorBoundary(
  memo(({ ghoulId, onClose, onSuccess }) => {
    const { translate } = useTranslate();

    const { editGhoul } = useActions();
    const data = useEditGhoulWindowSelector(ghoulId);

    // Данные форм
    const [form, setForm] = useState<Ghoul>(data.unit);

    return (
      <DialogWindow
        size="lg"
        title={translate("editKindred.title")}
        onConfirm={() => {
          editGhoul(ghoulId, form);
          onSuccess();
        }}
        onCancel={() => {
          setForm(data.unit);
          onClose();
        }}
        onClose={() => {
          setForm(data.unit);
          onClose();
        }}
      >
        <EditGhoulForm ghoul={form} onChange={setForm} />
      </DialogWindow>
    );
  }),
);
