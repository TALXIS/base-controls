import { translateLabels } from "@labels";
import { LOOKUP_MANY_LABELS } from "./en";

export const LOOKUP_MANY_LABELS_HU = translateLabels(LOOKUP_MANY_LABELS, {
    'lookupMany.noRecordsFound': 'Nincsenek rekordok.',
    'lookupMany.loading': 'Betöltés...',
    'lookupMany.loadLookupManyFailed': 'A kapcsolódó rekordok nem tölthetők be.',
    'lookupMany.remove': '{{ name }} eltávolítása',
});
