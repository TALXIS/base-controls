import type * as GroupingUiNamespace from './namespace';

export * as GroupingUi from './namespace';

/** What draws grouping, and nothing that knows which groups. */
export type IGroupingUi = typeof GroupingUiNamespace;
