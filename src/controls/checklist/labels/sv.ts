import { translateLabels } from "@labels";
import { CHECKLIST_LABELS } from "./en";

export const CHECKLIST_LABELS_SV = translateLabels(CHECKLIST_LABELS, {
    'checklist.newItemPlaceholder': 'Lägg till ett objekt...',
    'checklist.markItemFinished': 'Markera som klar',
    'checklist.deleteItem': 'Ta bort',
    'checklist.confirmDialog.deleteItem.text': 'Vill du verkligen ta bort det här objektet?',
});
