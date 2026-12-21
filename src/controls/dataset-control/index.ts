import type * as DatasetControlNamespace from './namespace';

export * as DatasetControl from './namespace';
/** The parts of the control, attached to the control itself. */
export type IDatasetControlParts = Omit<typeof DatasetControlNamespace, 'Root'>;
/** Loads the provider through `onLoad`, holds every part inside it and draws what fails in their place. */
export type IDatasetControlNamespace = typeof DatasetControlNamespace;
export type { IDatasetControlProps, IDatasetControlComponents } from './DatasetControl';
export { createUserQueriesModule, USER_QUERIES_LABELS, USER_QUERIES_LABELS_CS, USER_QUERIES_GROUP, createTalxisUserQueriesModule, createDataverseUserQueriesModule, createLocalStorageUserQueriesModule, DataverseUserQueriesStore, LocalStorageUserQueriesStore } from './modules/user-queries';
export type { ITalxisUserQueriesModuleParameters, IDataverseUserQueriesModuleParameters, IDataverseUserQueriesTable, ILocalStorageUserQueriesModuleParameters } from './modules/user-queries';
export type { IUserQueriesModule, IUserQueriesStore, IUserQueryListItem, IUserQueryColumn, IUserQueryView, IUserQuerySavedValueMap, IUserQueriesModuleParameters, UserQueries, IUserQueriesNamespace, IUserQueriesParts, IUserQueriesProps, IUserQueriesComponents, IUserQueriesUi } from './modules/user-queries';
export type { IDatasetControlSurface, IDatasetControlHooks, DatasetControlSurfacesHook } from './runtime/interfaces';
export type {
    IDatasetControl, IDatasetControlServiceMap, IDatasetControlControlMap, IDatasetControlStore, IDatasetControlSingleViewStore, IDatasetControlViewsStore,
    IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewControl, IDatasetControlViewParameters, IDatasetControlResolvedView, IDatasetControlViewGroup, IDatasetControlProviderState, IDatasetControlModule, IDatasetControlModuleMap, IDatasetControlModuleLocator,
} from './runtime';
export { useDatasetControl, useDatasetControlModule, useDataProvider, useDataProviderEvents } from './adapters/root';
export { useDatasetControlHeader } from './ui/header';
export { DATASET_CONTROL_LABELS, DATASET_CONTROL_LABELS_CS } from './adapters/root';
export { VIEW_SWITCHER_LABELS, VIEW_SWITCHER_LABELS_CS } from './adapters/view-switcher';
export { QUICK_FIND_LABELS, QUICK_FIND_LABELS_CS } from './adapters/quick-find';
export { PAGINATION_LABELS, PAGINATION_LABELS_CS } from './adapters/pagination';
export { PAGE_SIZE_SWITCHER_LABELS, PAGE_SIZE_SWITCHER_LABELS_CS, DEFAULT_PAGE_SIZES } from './adapters/page-size-switcher';
export { EMPTY_STATE_LABELS, EMPTY_STATE_LABELS_CS } from './adapters/empty-state';
export { EDIT_COLUMNS_LABELS, EDIT_COLUMNS_LABELS_CS } from './adapters/edit-columns';
export type { IDatasetControlRegion } from './adapters/region';
export { useDatasetControlRegion } from './adapters/region';
export type { IViewSwitcher, ViewSwitcherCommandsHook, IViewSwitcherAdapterParameters, IViewSwitcherServiceMap } from './adapters/view-switcher';
export { DATASET_CONTROL_RIBBON_COMMAND_IDS } from './adapters/ribbon';
export { RIBBON_LABELS, RIBBON_LABELS_CS } from './adapters/ribbon';
export type { IDatasetControlRibbon, IDatasetControlRibbonServiceMap, IDatasetControlRibbonAdapterParameters } from './adapters/ribbon';
export type { IQuickFind, IQuickFindEvents } from './adapters/quick-find';
export type { IPagination, IPaginationEvents } from './adapters/pagination';
export type { IPageSizeSwitcher, IPageSizeSwitcherEvents, IDatasetControlRecordRange, IPageSizeSwitcherAdapterParameters, IPageSizeSwitcherServiceMap } from './adapters/page-size-switcher';
export type { IEditColumns, IEditColumnsEvents, EditColumnsCommandsHook, EditColumnsColumnCommandsHook, EditColumnsSession } from './adapters/edit-columns';
export type {
    IDatasetControlUi, IDatasetControlHeader, IEditColumnsListColumn,
} from './ui';
