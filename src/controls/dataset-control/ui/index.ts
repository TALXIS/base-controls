import type * as DatasetControlUiNamespace from './namespace';

export * as DatasetControlUi from './namespace';
export type { IDatasetControlHeader } from './header';
export type { IEditColumnsListColumn } from './edit-columns/column-list';

/** The dataset control's parts as plain UI, with no control behind them. */
export type IDatasetControlUi = typeof DatasetControlUiNamespace;
