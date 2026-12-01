import { translateLabels } from "@labels";
import { CHECKLIST_LABELS } from "./en";

export const CHECKLIST_LABELS_PL = translateLabels(CHECKLIST_LABELS, {
    'checklist.newItemPlaceholder': 'Dodaj element...',
    'checklist.markItemFinished': 'Oznacz jako ukończone',
    'checklist.deleteItem': 'Usuń',
    'checklist.confirmDialog.deleteItem.text': 'Czy na pewno chcesz usunąć ten element?',
});
