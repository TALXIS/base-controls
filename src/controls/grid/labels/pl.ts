import { translateLabels } from "@labels";
import { GRID_LABELS } from "./en";

export const GRID_LABELS_PL = translateLabels(GRID_LABELS, {
    'grid.noRecordsFound': 'Nie znaleziono żadnych rekordów.',
    'grid.valueLocked': 'Tej wartości nie można edytować.',
    'grid.recordLocked': 'Tego rekordu nie można edytować.',
    'grid.columnLocked': 'Tej kolumny nie można edytować.',
    'grid.recordSaveErrorTitle': 'Twoje zmiany nie zostały zapisane',
    'grid.recordSaveErrorDismiss': 'Zamknij',
});
