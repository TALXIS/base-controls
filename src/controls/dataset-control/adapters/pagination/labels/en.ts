import { defineLabels } from "@labels";

/** The strings of the pagination. */
export const PAGINATION_LABELS = defineLabels({
    /** The first page button's tooltip. */
    'pagination.firstPageTooltip': 'First page',
    /** The previous page button's tooltip. */
    'pagination.previousPageTooltip': 'Previous',
    /** The next page button's tooltip. */
    'pagination.nextPageTooltip': 'Next',
    /** The last page button's tooltip. */
    'pagination.lastPageTooltip': 'Last page',
    /** The text before the page number field. */
    'pagination.page': 'Page',
    /** `count` is how many pages there are, e.g. `52` or `200+`. */
    'pagination.pageCount': 'of {{ count }}',
    /** The page number field's accessible name. */
    'pagination.pageNumber': 'Page number',
});
