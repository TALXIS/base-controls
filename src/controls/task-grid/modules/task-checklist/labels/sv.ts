import { translateLabels } from "@labels";
import { TASK_CHECKLIST_LABELS } from "./en";

export const TASK_CHECKLIST_LABELS_SV = translateLabels(TASK_CHECKLIST_LABELS, {
    'taskChecklist.checklist': 'Checklista',
    'taskChecklist.loadChecklistFailed': 'Checklistorna kunde inte läsas in.',
});
