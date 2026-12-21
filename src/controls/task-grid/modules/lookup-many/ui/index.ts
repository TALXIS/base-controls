import type * as LookupManyUiNamespace from './namespace';

export * as LookupManyUi from './namespace';
export type { LookupManyFilterValueKind } from './filter';

/** What the lookup-many module draws, with no runtime behind it. */
export type ILookupManyUi = typeof LookupManyUiNamespace;
