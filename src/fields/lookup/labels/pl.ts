import { translateLabels } from "@labels";
import { LOOKUP_LABELS } from "./en";

export const LOOKUP_LABELS_PL = translateLabels(LOOKUP_LABELS, {
    'lookup.search': 'Szukaj',
    'lookup.newRecord': 'Nowy rekord',
    'lookup.searching': 'Wyszukiwanie...',
    'lookup.noRecordsFound': 'Nie znaleziono żadnych rekordów',
    'lookup.resultsFrom': 'Wyniki z:',
    'lookup.noName': '(Bez nazwy)',
    'lookup.placeholder': 'Szukaj',
    'lookup.record': 'Rekord',
    'lookup.all': 'Wszystko',
});
