import { translateLabels } from "@labels";
import { CUSTOM_COLUMNS_LABELS } from "./en";

export const CUSTOM_COLUMNS_LABELS_PL = translateLabels(CUSTOM_COLUMNS_LABELS, {
    'customColumns.addCustomColumn': 'Dodaj kolumnę niestandardową',
    'customColumns.editCustomColumn': 'Edytuj kolumnę niestandardową',
    'customColumns.deleteCustomColumn': 'Usuń kolumnę niestandardową',
    'customColumns.confirmColumnDelete': 'Czy chcesz usunąć tę kolumnę i jej wartości we wszystkich zadaniach?',
    'customColumns.customColumnsFailed': 'Nie udało się zmienić kolumny niestandardowej.',
    'customColumns.loadCustomColumnsFailed': 'Nie udało się załadować wartości kolumn niestandardowych.',
    'customColumns.newColumnName': 'Kolumna niestandardowa {{ number }}',
    'customColumns.yes': 'Tak',
    'customColumns.no': 'Nie',
});
