import type * as AggregationNamespace from './namespace';

export * from './createAggregationModule';
export type { IGridAggregation } from './GridAggregation';
export type { IGridAggregationComponents } from './components';
export * from './labels';
/** What the aggregation module draws, as adapters and as plain UI. */
export type IAggregationNamespace = typeof AggregationNamespace;
export type { IAggregationUi } from './ui';
