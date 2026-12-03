import { translateLabels } from "@labels";
import { PAGINATION_LABELS } from "./en";

export const PAGINATION_LABELS_CS = translateLabels(PAGINATION_LABELS, {
    'pagination.firstPageTooltip': 'První stránka',
    'pagination.previousPageTooltip': 'Předchozí',
    'pagination.nextPageTooltip': 'Další',
    'pagination.lastPageTooltip': 'Poslední stránka',
    'pagination.page': 'Stránka',
    'pagination.pageCount': 'z {{ count }}',
    'pagination.pageNumber': 'Číslo stránky',
});
