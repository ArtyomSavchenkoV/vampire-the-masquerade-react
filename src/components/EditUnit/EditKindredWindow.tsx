import { Button } from "baseComponents/Button";
import { DialogWindow } from "baseComponents/DialogWindow";
import { ComponentProps, FC, memo, useState } from "react";
import useTranslate from "services/translate/useTranslate";
import { EditKindredForm } from "commonComponents/editUnitForms/EditKindredForm";
import { useActions } from "store/selectors";
import { clanes } from "data/clanes";
import { initialKindred } from "data/initialKindred";
import { ClanName } from "domain/Clan";
import { Kindred } from "domain/kindred/Kindred";
import { useEditKindredWindowSelector } from "./selectors";
import { withErrorBoundary } from "baseComponents/hoc/withErrorBoundary";

interface TProps extends Omit<ComponentProps<typeof Button>, "onClick" | "children"> {
  kindredId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const EditKindredWindow: FC<TProps> = withErrorBoundary(
  memo(({ kindredId, onClose, onSuccess }) => {
    const { translate } = useTranslate();

    const { editKindred } = useActions();
    const data = useEditKindredWindowSelector(kindredId);

    // Данные форм
    const [kindredForm, setKindredForm] = useState<Kindred>(data.unit);

    const changeClanHandler = (clanName: ClanName) => {
      setKindredForm({
        ...initialKindred,
        clan: clanes[clanName],
      });
    };

    return (
      <DialogWindow
        size="lg"
        title={translate("editKindred.title")}
        onConfirm={() => {
          editKindred(kindredId, kindredForm);
          onSuccess();
        }}
        onCancel={() => {
          setKindredForm(data.unit);
          onClose();
        }}
        onClose={() => {
          setKindredForm(data.unit);
          onClose();
        }}
      >
        <EditKindredForm
          kindred={kindredForm}
          onChange={setKindredForm}
          onClanChange={changeClanHandler}
        />
      </DialogWindow>
    );
  }),
);
