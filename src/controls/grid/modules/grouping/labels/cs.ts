import { translateLabels } from "@labels";
import { GRID_GROUPING_LABELS } from "./en";

export const GRID_GROUPING_LABELS_CS = translateLabels(GRID_GROUPING_LABELS, {
    'gridGrouping.group': 'Seskupit',
    'gridGrouping.ungroup': 'Zrušit seskupení',
    'gridGrouping.maximumGroupChildrenLimitReached': 'Bylo dosaženo maximálního limitu {{maxGroupChildren}} podřízených záznamů. Záznamy nad tento limit nebudou načteny.',
    'gridGrouping.headerTitle': 'Skupina',
    'gridGrouping.menuSection': 'Seskupení',
    'gridGrouping.expandLevel': 'Rozbalit o jednu úroveň',
    'gridGrouping.collapseLevel': 'Sbalit o jednu úroveň',
    'gridGrouping.expand': 'Rozbalit',
    'gridGrouping.collapse': 'Sbalit',
    'gridGrouping.groupSelectionLimitMessage': 'Tento výběr by načetl záznamy více než {{maxGroupLoads}} skupin. Vyberte méně skupin, nebo je rozbalte a vyberte jejich záznamy.',
    'gridGrouping.groupSelectionLimitConfirm': 'OK',
    'gridGrouping.selectionLoadingMessage': 'Vybírám záznamy…',
});
