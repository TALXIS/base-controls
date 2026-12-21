import { translateLabels } from "@labels";
import { QUICK_FIND_LABELS } from "./en";

export const QUICK_FIND_LABELS_PL = translateLabels(QUICK_FIND_LABELS, {
    'quickFind.searchPlaceholder': 'Szukaj: {{ collection }}...',
    'quickFind.defaultCollectionName': 'rekordy',
    'quickFind.leadingWildcardWarning': 'Aby uzyskać szybsze wyniki, nie zaczynaj od gwiazdki (*)',
    'quickFind.columnsHintStart': 'Zastosuj',
    'quickFind.columnsHintOperator': 'zaczyna się od',
    'quickFind.columnsHintEnd': 'filtruj według tych kolumn:',
});
