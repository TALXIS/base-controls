import { translateLabels } from "@labels";
import { GRID_GROUPING_LABELS } from "./en";

export const GRID_GROUPING_LABELS_PL = translateLabels(GRID_GROUPING_LABELS, {
    'gridGrouping.group': 'Grupuj',
    'gridGrouping.ungroup': 'Rozgrupuj',
    'gridGrouping.maximumGroupChildrenLimitReached': 'Osiągnięto maksymalny limit {{maxGroupChildren}} rekordów podrzędnych. Rekordy powyżej tego limitu nie zostaną załadowane.',
    'gridGrouping.headerTitle': 'Grupa',
    'gridGrouping.menuSection': 'Grupowanie',
    'gridGrouping.expandLevel': 'Rozwiń jeden poziom',
    'gridGrouping.collapseLevel': 'Zwiń jeden poziom',
    'gridGrouping.expand': 'Rozwiń',
    'gridGrouping.collapse': 'Zwiń',
    'gridGrouping.selectionLimitMessage': 'Liczba rekordów w tym wyborze: {{count}}. Jednocześnie możesz wybrać maksymalnie {{max}}. Wybierz mniej grup albo rozwiń grupę i wybierz jej rekordy.',
    'gridGrouping.selectionLoadingMessage': 'Wybieranie rekordów…',
    'gridGrouping.selectionLoadingCountMessage': 'Wybieranie rekordów ({{count}})…',
});
