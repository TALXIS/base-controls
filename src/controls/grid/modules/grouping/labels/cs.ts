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
    'gridGrouping.selectionPartlyLoadedMessage': 'Vybraná skupina obsahuje více než {{max}} záznamů, a nelze je proto načíst všechny. Skupinu rozbalte a vyberte její záznamy.',
    'gridGrouping.selectionGroupLimitMessage': 'Tento výběr by musel načíst více než {{max}} skupin. Vyberte méně skupin, nebo skupinu rozbalte a vyberte její záznamy.',
    'gridGrouping.selectionLoadingMessage': 'Vybírám záznamy…',
    'gridGrouping.selectionLoadingCountMessage': 'Vybírám {{count}} záznamů…',
});
