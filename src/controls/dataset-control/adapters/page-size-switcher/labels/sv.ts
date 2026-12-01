import { translateLabels } from "@labels";
import { PAGE_SIZE_SWITCHER_LABELS } from "./en";

export const PAGE_SIZE_SWITCHER_LABELS_SV = translateLabels(PAGE_SIZE_SWITCHER_LABELS, {
    'pageSizeSwitcher.recordRange': '{{ start }} - {{ end }}',
    'pageSizeSwitcher.recordTotal': 'av {{ total }}',
    'pageSizeSwitcher.pageSizeTooltip': 'Poster per sida',
});
