import type * as GridUiNamespace from './namespace';

export * as GridUi from './namespace';
export type { IFileValue } from './value-renderer/file';

/** The grid's parts as plain UI, with no grid behind them. */
export type IGridUi = typeof GridUiNamespace;
