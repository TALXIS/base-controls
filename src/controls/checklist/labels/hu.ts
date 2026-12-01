import { translateLabels } from "@labels";
import { CHECKLIST_LABELS } from "./en";

export const CHECKLIST_LABELS_HU = translateLabels(CHECKLIST_LABELS, {
    'checklist.newItemPlaceholder': 'Elem hozzáadása...',
    'checklist.markItemFinished': 'Megjelölés befejezettként',
    'checklist.deleteItem': 'Törlés',
    'checklist.confirmDialog.deleteItem.text': 'Biztosan törli ezt az elemet?',
});
