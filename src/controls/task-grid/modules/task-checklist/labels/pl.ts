import { translateLabels } from "@labels";
import { TASK_CHECKLIST_LABELS } from "./en";

export const TASK_CHECKLIST_LABELS_PL = translateLabels(TASK_CHECKLIST_LABELS, {
    'taskChecklist.checklist': 'Lista kontrolna',
    'taskChecklist.loadChecklistFailed': 'Nie udało się załadować list kontrolnych.',
});
