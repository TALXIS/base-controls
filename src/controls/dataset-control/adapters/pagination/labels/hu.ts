import { translateLabels } from "@labels";
import { PAGINATION_LABELS } from "./en";

export const PAGINATION_LABELS_HU = translateLabels(PAGINATION_LABELS, {
    'pagination.firstPageTooltip': 'Első oldal',
    'pagination.previousPageTooltip': 'Előző',
    'pagination.nextPageTooltip': 'Következő',
    'pagination.currentPage': '{{ number }}. oldal',
});
