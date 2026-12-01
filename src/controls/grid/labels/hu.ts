import { translateLabels } from "@labels";
import { GRID_LABELS } from "./en";

export const GRID_LABELS_HU = translateLabels(GRID_LABELS, {
    'grid.noRecordsFound': 'Nem található rekord.',
    'grid.valueLocked': 'Ez az érték nem szerkeszthető.',
    'grid.recordLocked': 'Ez a rekord nem szerkeszthető.',
    'grid.columnLocked': 'Ez az oszlop nem szerkeszthető.',
    'grid.recordSaveErrorTitle': 'A módosítások nem lettek mentve',
    'grid.recordSaveErrorDismiss': 'Bezárás',
});
