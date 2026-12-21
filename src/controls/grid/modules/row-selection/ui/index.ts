import type * as RowSelectionUiNamespace from './namespace';

export * as RowSelectionUi from './namespace';

/** What draws row selection, and nothing that knows which row. */
export type IRowSelectionUi = typeof RowSelectionUiNamespace;
