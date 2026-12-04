import { Button } from "baseComponents/Button";
import { DialogWindow } from "baseComponents/DialogWindow";
import { ComponentProps, FC, memo, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { EditCreatureForm } from "commonComponents/editUnitForms/EditCreatureForm";
import { useActions } from "store/selectors";
import { Creature } from "domain/creature/Creature";
import { useEditCreatureWindowSelector } from "./selectors";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps extends Omit<ComponentProps<typeof Button>, "onClick" | "children"> {
  creatureId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditCreatureWindow: FC<TProps> = withErrorBoundary(
  memo(({ creatureId, onClose, onSuccess }) => {
    const { translate } = useTranslate();

    const { editCreature } = useActions();
    const data = useEditCreatureWindowSelector(creatureId);

    // Данные форм
    const [form, setForm] = useState<Creature>(data.unit);

    return (
      <DialogWindow
        size="lg"
        title={translate("editKindred.title")}
        onConfirm={() => {
          editCreature(creatureId, form);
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
        <EditCreatureForm creature={form} onChange={setForm} />
      </DialogWindow>
    );
  }),
);
