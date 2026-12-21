import { translateLabels } from "@labels";
import { LOOKUP_MANY_LABELS } from "./en";

export const LOOKUP_MANY_LABELS_SV = translateLabels(LOOKUP_MANY_LABELS, {
    'lookupMany.noRecordsFound': 'Inga poster hittades.',
    'lookupMany.loading': 'Läser in...',
    'lookupMany.loadLookupManyFailed': 'De relaterade posterna kunde inte läsas in.',
    'lookupMany.remove': 'Ta bort {{ name }}',
});
