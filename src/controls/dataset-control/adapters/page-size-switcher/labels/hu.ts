import { translateLabels } from "@labels";
import { PAGE_SIZE_SWITCHER_LABELS } from "./en";

export const PAGE_SIZE_SWITCHER_LABELS_HU = translateLabels(PAGE_SIZE_SWITCHER_LABELS, {
    'pageSizeSwitcher.recordRange': '{{ start }} - {{ end }}',
    'pageSizeSwitcher.recordTotal': '/ {{ total }}',
    'pageSizeSwitcher.pageSizeTooltip': 'Rekordok oldalanként',
});
