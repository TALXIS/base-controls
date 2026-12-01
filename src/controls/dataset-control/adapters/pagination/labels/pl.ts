import { translateLabels } from "@labels";
import { PAGINATION_LABELS } from "./en";

export const PAGINATION_LABELS_PL = translateLabels(PAGINATION_LABELS, {
    'pagination.firstPageTooltip': 'Pierwsza strona',
    'pagination.previousPageTooltip': 'Poprzednia',
    'pagination.nextPageTooltip': 'Następna',
    'pagination.currentPage': 'Strona {{ number }}',
});
