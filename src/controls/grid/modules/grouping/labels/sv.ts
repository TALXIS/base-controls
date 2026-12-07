import { translateLabels } from "@labels";
import { GRID_GROUPING_LABELS } from "./en";

export const GRID_GROUPING_LABELS_SV = translateLabels(GRID_GROUPING_LABELS, {
    'gridGrouping.group': 'Gruppera',
    'gridGrouping.ungroup': 'Avgruppera',
    'gridGrouping.maximumGroupChildrenLimitReached': 'Gränsen på {{maxGroupChildren}} underordnade poster har nåtts. Poster över gränsen läses inte in.',
    'gridGrouping.headerTitle': 'Grupp',
    'gridGrouping.menuSection': 'Gruppering',
    'gridGrouping.expandLevel': 'Expandera en nivå',
    'gridGrouping.collapseLevel': 'Komprimera en nivå',
    'gridGrouping.expand': 'Expandera',
    'gridGrouping.collapse': 'Komprimera',
    'gridGrouping.selectionPartlyLoadedMessage': 'En vald grupp innehåller fler än {{max}} poster, så alla kan inte läsas in. Expandera gruppen och välj dess poster.',
    'gridGrouping.selectionGroupLimitMessage': 'Det här urvalet skulle behöva läsa in fler än {{max}} grupper. Välj färre grupper, eller expandera en grupp och välj dess poster.',
    'gridGrouping.selectionLoadingMessage': 'Väljer poster…',
    'gridGrouping.selectionLoadingCountMessage': 'Väljer {{count}} poster…',
});
