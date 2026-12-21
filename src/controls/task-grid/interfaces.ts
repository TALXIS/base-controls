import type { IGridModule, IGridModuleMap, IGridProps } from "@controls/grid";
import type { ITaskRuntime } from "./runtime";
import type { IDatasetControlView, IDatasetControlViewDefinition } from "@controls/dataset-control";
import type { ITaskDataProvider, ITaskDataProviderParameters, ITaskStore, ITaskViewData } from "./runtime/provider";

/** The task grid's own variants of the grid modules it takes, by name. */
export interface ITaskGridGridModuleMap { }

/** A grid module a task grid accepts. */
export type ITaskGridGridModule = IGridModule<Exclude<keyof IGridModuleMap, 'rowModel' | 'editing' | 'grouping' | 'aggregation' | 'taskTree'>> | ITaskGridGridModuleMap[keyof ITaskGridGridModuleMap];

interface ITaskGridLoadResultBase extends Pick<ITaskDataProviderParameters, 'fieldMapping' | 'rootTaskId' | 'hoursPerDay'> {
    /** Where the tasks are kept, such as a `MemoryTaskStore` or a `DataverseTaskStore`. */
    store: ITaskStore;
}

/** What `onLoad` returns for a task grid with one view. */
export interface ITaskGridSingleViewLoadResult extends ITaskGridLoadResultBase {
    getViews?: never;
    getView?: never;
    setDefaultView?: never;
}

/** What `onLoad` returns for a task grid with views to switch between. */
export interface ITaskGridViewsLoadResult extends ITaskGridLoadResultBase {
    getViews(): Promise<IDatasetControlView[]>;
    /** Sets the task provider up for the view and returns its columns, with any totals or grouping. */
    getView(viewId: string, provider: ITaskDataProvider): Promise<IDatasetControlViewDefinition<ITaskViewData>>;
    /** Makes the view the user's default; left out when the host cannot keep one. */
    setDefaultView?(viewId: string): Promise<void>;
}

/** What a `TaskGrid.DatasetControl`'s `onLoad` returns. */
export type ITaskGridLoadResult = ITaskGridSingleViewLoadResult | ITaskGridViewsLoadResult;

/** The tasks of a `TaskGrid.DatasetControl`, drawn as a tree in its body. */
export interface ITaskGridProps extends Omit<IGridProps, 'modules'> {
    /** Read once, at mount, and loaded after the task tree. */
    modules?: ITaskGridGridModule[];
    /** How many levels of tasks open themselves while the view has none saved; read at mount. */
    defaultExpandedLevel?: number;
}
