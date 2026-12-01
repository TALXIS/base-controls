import { translateLabels } from "@labels";
import { QUICK_FIND_LABELS } from "./en";

export const QUICK_FIND_LABELS_HU = translateLabels(QUICK_FIND_LABELS, {
    'quickFind.searchPlaceholder': 'Keresés: {{ collection }}...',
    'quickFind.defaultCollectionName': 'rekord',
    'quickFind.leadingWildcardWarning': 'A gyorsabb találatok érdekében ne kezdd a keresést csillaggal (*)',
    'quickFind.columnsHintStart': 'Alkalmazza a',
    'quickFind.columnsHintOperator': 'ezzel kezdődik',
    'quickFind.columnsHintEnd': 'szűrőt a következő oszlopokra:',
});
