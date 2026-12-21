import { translateLabels } from "@labels";
import { PAGINATION_LABELS } from "./en";

export const PAGINATION_LABELS_SV = translateLabels(PAGINATION_LABELS, {
    'pagination.firstPageTooltip': 'Första sidan',
    'pagination.previousPageTooltip': 'Föregående',
    'pagination.nextPageTooltip': 'Nästa',
    'pagination.lastPageTooltip': 'Sista sidan',
    'pagination.page': 'Sida',
    'pagination.pageCount': 'av {{ count }}',
    'pagination.pageNumber': 'Sidnummer',
});
