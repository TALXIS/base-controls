import { translateLabels } from "@labels";
import { GRID_GROUPING_LABELS } from "./en";

export const GRID_GROUPING_LABELS_HU = translateLabels(GRID_GROUPING_LABELS, {
    'gridGrouping.group': 'Csoportosítás',
    'gridGrouping.ungroup': 'Csoportosítás megszüntetése',
    'gridGrouping.maximumGroupChildrenLimitReached': 'Elérted az alárendelt rekordok maximális számát ({{maxGroupChildren}}). Az e korláton felüli rekordok nem töltődnek be.',
    'gridGrouping.headerTitle': 'Csoport',
    'gridGrouping.menuSection': 'Csoportosítás',
    'gridGrouping.expandLevel': 'Egy szint kibontása',
    'gridGrouping.collapseLevel': 'Egy szint összecsukása',
    'gridGrouping.expand': 'Kibontás',
    'gridGrouping.collapse': 'Összecsukás',
    'gridGrouping.selectionPartlyLoadedMessage': 'Egy kijelölt csoport több mint {{max}} rekordot tartalmaz, ezért nem tölthető be teljesen. Bontsa ki a csoportot, és jelölje ki a rekordjait.',
    'gridGrouping.selectionGroupLimitMessage': 'Ehhez a kijelöléshez több mint {{max}} csoportot kellene betölteni. Jelöljön ki kevesebb csoportot, vagy bontson ki egy csoportot, és jelölje ki a rekordjait.',
    'gridGrouping.selectionLoadingMessage': 'Rekordok kijelölése…',
    'gridGrouping.selectionLoadingCountMessage': 'Rekordok kijelölése ({{count}})…',
});
