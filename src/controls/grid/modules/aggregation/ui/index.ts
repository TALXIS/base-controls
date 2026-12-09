import { TotalValue } from './total-value';

export const AggregationUi = {
    /** What a total reads as, with the pieces its slots draw. */
    TotalValue,
};

/** What draws the totals, and nothing that knows which column. */
export type IAggregationUi = typeof AggregationUi;
