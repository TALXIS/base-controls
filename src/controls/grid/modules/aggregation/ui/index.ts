import type * as AggregationUiNamespace from './namespace';

export * as AggregationUi from './namespace';

/** What draws the totals, and nothing that knows which column. */
export type IAggregationUi = typeof AggregationUiNamespace;
