import { AggregateCell } from './adapters/aggregate-cell';
import { TotalCell } from './adapters/total-cell';
import { TotalValue } from './adapters/total-value';
import { AggregationUi } from './ui';

export const Aggregation = {
    /** What a column that totals something draws in a group's row: what that group adds up to. */
    AggregateCell,
    /** What a column that totals something draws in the row pinned under the rest. */
    TotalCell,
    /** What the cell's column adds up to, and what that total is called. */
    TotalValue,
    /** The aggregation module's parts as plain UI, with no grid behind them. */
    Ui: AggregationUi,
};

/** What the aggregation module draws, as adapters and as plain UI. */
export type IAggregationNamespace = typeof Aggregation;
