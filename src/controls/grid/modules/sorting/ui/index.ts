import type * as SortingUiNamespace from './namespace';

export * as SortingUi from './namespace';

/** What draws sorting, and nothing that knows which column. */
export type ISortingUi = typeof SortingUiNamespace;
