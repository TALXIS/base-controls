import { translateLabels } from "@labels";
import { LOOKUP_LABELS } from "./en";

export const LOOKUP_LABELS_SV = translateLabels(LOOKUP_LABELS, {
    'lookup.search': 'Sök',
    'lookup.newRecord': 'Ny post',
    'lookup.searching': 'Söker...',
    'lookup.noRecordsFound': 'Inga poster hittades',
    'lookup.resultsFrom': 'Resultat från:',
    'lookup.noName': '(Inget namn)',
    'lookup.placeholder': 'Sök',
    'lookup.record': 'Post',
    'lookup.all': 'Alla',
});
