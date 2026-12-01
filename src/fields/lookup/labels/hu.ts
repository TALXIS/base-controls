import { translateLabels } from "@labels";
import { LOOKUP_LABELS } from "./en";

export const LOOKUP_LABELS_HU = translateLabels(LOOKUP_LABELS, {
    'lookup.search': 'Keresés',
    'lookup.newRecord': 'Új rekord',
    'lookup.searching': 'Keresés...',
    'lookup.noRecordsFound': 'Nem található rekord',
    'lookup.resultsFrom': 'Találatok innen:',
    'lookup.noName': '(Névtelen)',
    'lookup.placeholder': 'Keresés',
    'lookup.record': 'Rekord',
    'lookup.all': 'Összes',
});
