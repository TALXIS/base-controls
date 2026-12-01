import { translateLabels } from "@labels";
import { CUSTOM_COLUMNS_LABELS } from "./en";

export const CUSTOM_COLUMNS_LABELS_HU = translateLabels(CUSTOM_COLUMNS_LABELS, {
    'customColumns.addCustomColumn': 'Egyéni oszlop hozzáadása',
    'customColumns.editCustomColumn': 'Egyéni oszlop szerkesztése',
    'customColumns.deleteCustomColumn': 'Egyéni oszlop törlése',
    'customColumns.confirmColumnDelete': 'Törli ezt az oszlopot és az értékeit minden feladatban?',
    'customColumns.customColumnsFailed': 'Az egyéni oszlop nem módosítható.',
    'customColumns.loadCustomColumnsFailed': 'Az egyéni oszlopok értékei nem tölthetők be.',
    'customColumns.newColumnName': 'Egyéni oszlop {{ number }}',
    'customColumns.yes': 'Igen',
    'customColumns.no': 'Nem',
});
