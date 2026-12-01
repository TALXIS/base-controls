import { translateLabels } from "@labels";
import { GRID_AGGREGATION_LABELS } from "./en";

export const GRID_AGGREGATION_LABELS_PL = translateLabels(GRID_AGGREGATION_LABELS, {
    'gridAggregation.totalNone': 'Brak',
    'gridAggregation.totalAverage': 'Średnia',
    'gridAggregation.totalMaximum': 'Maksimum',
    'gridAggregation.totalMinimum': 'Minimum',
    'gridAggregation.totalSum': 'Suma',
    'gridAggregation.totalCount': 'Liczba (łącznie z pustymi wartościami)',
    'gridAggregation.totalCountColumn': 'Liczba',
    'gridAggregation.menuSection': 'Sumy',
});
