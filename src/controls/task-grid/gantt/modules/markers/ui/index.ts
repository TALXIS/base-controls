import type * as MarkersUiNamespace from './namespace';

export * as MarkersUi from './namespace';
export type { MarkerChipDirection } from './scale';
export type { MarkerLineStyle } from './line';

/** What the markers module draws, with no runtime behind it. */
export type IMarkersUi = typeof MarkersUiNamespace;
