import { Button } from "baseComponents/Button";
import { DialogWindow } from "baseComponents/DialogWindow";
import { ComponentProps, FC, memo, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { EditHumanForm } from "commonComponents/editUnitForms/EditHumanForm";
import { useActions } from "store/selectors";
import { Human } from "domain/human/Human";
import { useEditHumanWindowSelector } from "./selectors";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps extends Omit<ComponentProps<typeof Button>, "onClick" | "children"> {
  humanId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditHumanWindow: FC<TProps> = withErrorBoundary(
  memo(({ humanId, onClose, onSuccess }) => {
    const { translate } = useTranslate();

    const { editHuman } = useActions();
    const data = useEditHumanWindowSelector(humanId);

    // Данные форм
    const [form, setForm] = useState<Human>(data.unit);

    return (
      <DialogWindow
        size="lg"
        title={translate("editKindred.title")}
        onConfirm={() => {
          editHuman(humanId, form);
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
        <EditHumanForm human={form} onChange={setForm} />
      </DialogWindow>
    );
  }),
);
