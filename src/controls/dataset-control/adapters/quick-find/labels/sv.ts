import { translateLabels } from "@labels";
import { QUICK_FIND_LABELS } from "./en";

export const QUICK_FIND_LABELS_SV = translateLabels(QUICK_FIND_LABELS, {
    'quickFind.searchPlaceholder': 'Sök {{ collection }}...',
    'quickFind.defaultCollectionName': 'poster',
    'quickFind.leadingWildcardWarning': 'Börja inte med en asterisk (*) för snabbare resultat',
    'quickFind.columnsHintStart': 'Använd',
    'quickFind.columnsHintOperator': 'börjar med',
    'quickFind.columnsHintEnd': 'filter på de här kolumnerna:',
});
