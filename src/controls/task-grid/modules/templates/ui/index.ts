import type * as TemplatesUiNamespace from './namespace';

export * as TemplatesUi from './namespace';
export type { ISelectorFrameParts } from './record-selector/frame';
export type { IRecordListItem } from './record-selector/list';

/** What the templates module draws, with no runtime behind it. */
export type ITemplatesUi = typeof TemplatesUiNamespace;
