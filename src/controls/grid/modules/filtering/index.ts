import type * as FilteringNamespace from './namespace';

export * from './createFilteringModule';
export type { IFilteringEvents, GridFilterControl, GridFilterControlParametersHook, IGridFilterControlHookParameters, IFiltering } from './Filtering';
export type { IGridFilteringIconComponents, IGridFilteringComponents } from './components';
export * from './labels';
export * from './adapters/dataset-column-filtering/labels';
/** What the filtering module draws, as adapters and as plain UI. */
export type IFilteringNamespace = typeof FilteringNamespace;
export type { IDatasetColumnFiltering, IDatasetColumnFilteringParameters } from './adapters/dataset-column-filtering/interfaces';
export type { IFilteringUi } from './ui';
