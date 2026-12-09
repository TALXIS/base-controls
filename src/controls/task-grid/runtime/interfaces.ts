import type { IUiCommand } from "@ui/slots";
import type { ITaskSavingChains } from "./saving";
import type { IDatasetControl, IDatasetControlStore } from "@controls/dataset-control/runtime";
import type { IPcfContext } from "@pcf/interfaces";
import type { IEventSubscriber, IRuntime, IServiceRegistry, IHookPoint } from "@core";
import type { ILabels, ILabelSet, Labels } from "@labels";
import type { IFieldMapping, ITaskDataProvider, ITaskView, ITaskViewData } from "./provider";
import type { ITaskActions } from "./tasks";
import type { ITaskSettings } from "../adapters/dataset-control/settings/TaskSettings";

/** A hook that changes an item `TaskGrid.DatasetControl.Ribbon` draws in place. */
export type TaskRibbonCommandUiHook = (command: IUiCommand) => void;

/** What the runtime reads of the grid's task tree. */
export interface ITaskGridTree {
    isFlatList(): boolean;
    setFlatList(isFlatList: boolean): void;
    /** Scrolls a task's row into view. */
    revealTask(taskId: string): void;
    /** Opens the task's subject for typing, unless the user is already typing somewhere else. */
    editTaskSubject(taskId: string): void;
}

/** The services a provider's platform provides, by augmenting this. */
export interface ITaskRuntimeModuleServiceMap { }

/** What reaches the runtime after it is built, and what a provider's platform provides. */
export interface ITaskRuntimeServiceMap extends ITaskRuntimeModuleServiceMap {
    /** The tasks of this mount, there once `onLoad` returned. */
    provider: ITaskDataProvider;
    /** The tree of the grid in the body, while it is drawn. */
    taskTree: ITaskGridTree;
}

export interface ITaskRuntimeHooks {
    /** Every item `TaskGrid.DatasetControl.Ribbon` draws, menus included. */
    readonly ribbonCommandUi: IHookPoint<TaskRibbonCommandUiHook>;
}

/** One mount of a `TaskGrid.DatasetControl`. */
export interface ITaskRuntime extends IRuntime {
    readonly services: IServiceRegistry<ITaskRuntimeServiceMap>;
    /** Every task action, run through the store under the loading overlay and its error shown. */
    readonly tasks: ITaskActions;
    /** The tasks a save can reach, held as saving until it settles. */
    readonly savingChains: ITaskSavingChains;
    /** The toggles `TaskGrid.DatasetControl.Settings` shows. */
    readonly settings: ITaskSettings;
    /** The DatasetControl of this mount. */
    readonly datasetControl: IDatasetControl<ITaskViewData>;
    readonly pcfContext: IPcfContext;
    /** Calls `onLoad`, then builds and provides the provider over the store it returns. */
    load(): Promise<IDatasetControlStore<ITaskViewData>>;
    /** The view this mount loaded. */
    getView(): ITaskView | undefined;
    getFieldMapping(): IFieldMapping;
    getProvider(): ITaskDataProvider;
    /** The strings of one set, as the control's labelsService gives them. */
    getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T>;
    /** Whether the matching tasks are listed on their own, without the tree. */
    isFlatList(): boolean;
    setFlatList(isFlatList: boolean): void;
    isCreationEnabled(): boolean;
    isEditingEnabled(): boolean;
    isDeletionEnabled(): boolean;
    /** Whether the task is closed to changes: the grid's record lock, or inactive while no grid is drawn. */
    isTaskLocked(taskId: string): boolean;
    /** How many hours a day of a task's duration holds. */
    getHoursPerDay(): number;
    readonly hooks: ITaskRuntimeHooks;
    /** Copies of the commands with every ribbon command UI hook applied, sub-menus included. */
    getRibbonCommands(commands: IUiCommand[]): IUiCommand[];
}

declare module "@controls/dataset-control/runtime/interfaces" {
    interface IDatasetControlModuleMap {
        /** What runs the task grid inside the control. */
        taskRuntime: ITaskRuntime;
    }
}
