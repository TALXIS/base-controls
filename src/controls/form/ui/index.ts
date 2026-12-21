import type * as FormUiNamespace from './namespace';

export * as FormUi from './namespace';
export type { TabLikeChild } from "./tabs";

/** The form's parts as plain UI, with no record behind them. */
export type IFormUi = typeof FormUiNamespace;
