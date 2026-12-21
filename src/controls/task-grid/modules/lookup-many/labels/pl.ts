import { translateLabels } from "@labels";
import { LOOKUP_MANY_LABELS } from "./en";

export const LOOKUP_MANY_LABELS_PL = translateLabels(LOOKUP_MANY_LABELS, {
    'lookupMany.noRecordsFound': 'Nie znaleziono rekordów.',
    'lookupMany.loading': 'Ładowanie...',
    'lookupMany.loadLookupManyFailed': 'Nie udało się załadować powiązanych rekordów.',
    'lookupMany.remove': 'Usuń {{ name }}',
});
