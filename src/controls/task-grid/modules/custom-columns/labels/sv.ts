import { translateLabels } from "@labels";
import { CUSTOM_COLUMNS_LABELS } from "./en";

export const CUSTOM_COLUMNS_LABELS_SV = translateLabels(CUSTOM_COLUMNS_LABELS, {
    'customColumns.addCustomColumn': 'Lägg till anpassad kolumn',
    'customColumns.editCustomColumn': 'Redigera anpassad kolumn',
    'customColumns.deleteCustomColumn': 'Ta bort anpassad kolumn',
    'customColumns.confirmColumnDelete': 'Vill du ta bort den här kolumnen och dess värden i alla uppgifter?',
    'customColumns.customColumnsFailed': 'Den anpassade kolumnen kunde inte ändras.',
    'customColumns.loadCustomColumnsFailed': 'Värdena i de anpassade kolumnerna kunde inte läsas in.',
    'customColumns.newColumnName': 'Anpassad kolumn {{ number }}',
    'customColumns.yes': 'Ja',
    'customColumns.no': 'Nej',
});
