import { translateLabels } from "@labels";
import { GRID_AGGREGATION_LABELS } from "./en";

export const GRID_AGGREGATION_LABELS_HU = translateLabels(GRID_AGGREGATION_LABELS, {
    'gridAggregation.totalNone': 'Nincs',
    'gridAggregation.totalAverage': 'Átlag',
    'gridAggregation.totalMaximum': 'Maximum',
    'gridAggregation.totalMinimum': 'Minimum',
    'gridAggregation.totalSum': 'Összeg',
    'gridAggregation.totalCount': 'Darabszám (üres értékekkel együtt)',
    'gridAggregation.totalCountColumn': 'Darabszám',
    'gridAggregation.menuSection': 'Összesítések',
});
