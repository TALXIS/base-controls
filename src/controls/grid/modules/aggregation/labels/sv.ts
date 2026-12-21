import { translateLabels } from "@labels";
import { GRID_AGGREGATION_LABELS } from "./en";

export const GRID_AGGREGATION_LABELS_SV = translateLabels(GRID_AGGREGATION_LABELS, {
    'gridAggregation.totalNone': 'Ingen',
    'gridAggregation.totalAverage': 'Medelvärde',
    'gridAggregation.totalMaximum': 'Maximum',
    'gridAggregation.totalMinimum': 'Minimum',
    'gridAggregation.totalSum': 'Summa',
    'gridAggregation.totalCount': 'Antal (inklusive tomma värden)',
    'gridAggregation.totalCountColumn': 'Antal',
    'gridAggregation.menuSection': 'Summor',
});
