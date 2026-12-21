import { translateLabels } from "@labels";
import { GRID_LABELS } from "./en";

export const GRID_LABELS_SV = translateLabels(GRID_LABELS, {
    'grid.noRecordsFound': 'Inga poster hittades.',
    'grid.valueLocked': 'Det här värdet kan inte redigeras.',
    'grid.recordLocked': 'Den här posten kan inte redigeras.',
    'grid.columnLocked': 'Den här kolumnen kan inte redigeras.',
    'grid.recordSaveErrorTitle': 'Dina ändringar sparades inte',
    'grid.recordSaveErrorDismiss': 'Stäng',
});
