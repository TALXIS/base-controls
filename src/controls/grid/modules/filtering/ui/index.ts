import type * as FilteringUiNamespace from './namespace';

export * as FilteringUi from './namespace';

/** What draws filtering, and nothing that knows which column. */
export type IFilteringUi = typeof FilteringUiNamespace;
