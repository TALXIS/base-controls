import { DataTypes, IAvailableColumnOptions, IColumn } from "@talxis/client-libraries";
import type { IUiCommand } from "@ui/slots";
import type { IRibbonCommand } from "@controls/ribbon";
import type { IDatasetControlStore } from "@controls/dataset-control/runtime/DatasetControlStore";
import type { IDatasetControl } from "@controls/dataset-control/runtime/interfaces";
import { DATASET_CONTROL_RIBBON_COMMAND_IDS } from "@controls/dataset-control/adapters/ribbon/Ribbon";
import type { IPcfContext } from "@pcf/interfaces";
import { HookRegistry, IRuntimeExecutor, IRuntimeLifecycle, IRuntimeLoading, IRuntimeNotifications, IRuntimePartMap, IRuntimeParts, ServiceRegistry, HOOK_PRIORITY } from "@core";
import { ILabels, ILabelSet, Labels } from "@labels";
import type { IFieldMapping, ITaskDataProvider, ITaskView, ITaskViewData } from "./provider";
import { PATH_COLUMN_NAME } from "./provider/record-tree";
import { TaskDataProvider } from "./provider/TaskDataProvider";
import { TASK_GRID_LABELS } from "../labels";
import type { ITaskDatasetControlProps } from "../adapters/dataset-control/TaskDatasetControl";
import { ITaskActions, TaskActions } from "./tasks";
import { runQuietly } from "./runQuietly";
import { TASK_GRID_PRIORITY } from "../priorities";
import { ITaskSavingChains, TaskSavingChains } from "./saving";
import { ITaskSettings, TaskSettings } from "../adapters/dataset-control/settings/TaskSettings";
import type { ITaskRuntime, ITaskRuntimeServiceMap, TaskRibbonCommandUiHook } from "./interfaces";

export interface ITaskRuntimeParameters {
    datasetControl: IDatasetControl;
    pcfContext: IPcfContext;
    /** The `TaskGrid.DatasetControl`'s current props. */
    getProps: () => ITaskDatasetControlProps;
}

export class TaskRuntime implements ITaskRuntime {
    public readonly services = new ServiceRegistry<ITaskRuntimeServiceMap>();
    private _getProps: () => ITaskDatasetControlProps;
    public readonly hooks = {
        ribbonCommandUi: new HookRegistry<TaskRibbonCommandUiHook>(),
    };
    public readonly tasks: ITaskActions = new TaskActions(this);
    private _savingChains = new TaskSavingChains();
    private _settings: TaskSettings;
    private _datasetControl: IDatasetControl<ITaskViewData>;
    private _pcfContext: IPcfContext;

    constructor(parameters: ITaskRuntimeParameters) {
        const datasetControl = parameters.datasetControl;
        this._getProps = parameters.getProps;
        this._datasetControl = datasetControl as IDatasetControl<ITaskViewData>;
        this._pcfContext = parameters.pcfContext;
        this._settings = new TaskSettings({ taskRuntime: this });
        this.services.observe('provider', provider => this._savingChains.attach(provider));
        datasetControl.parts.observe('ribbon', ribbon => { ribbon.hooks.commands.add(this._addCommands, TASK_GRID_PRIORITY.runtime); });
        datasetControl.modules.observe('userQueries', userQueries => {
            userQueries.saveWithView('sorting', () => this.getProvider().getSorting(), sorting => this.getProvider().setSorting(sorting));
            userQueries.saveWithView('filtering', () => this.getProvider().getFiltering(), filtering => this.getProvider().setFiltering(filtering));
            userQueries.saveWithView('quickFindColumns', () => this.getProvider().getQuickFindColumns().map(column => column.name), columns => this.getProvider().setQuickFindColumns(columns));
            userQueries.saveWithView('searchQuery', () => this.getProvider().getSearchQuery() || undefined, searchQuery => this.getProvider().setSearchQuery(searchQuery));
        });
    }

    public get savingChains(): ITaskSavingChains {
        return this._savingChains;
    }

    public get settings(): ITaskSettings {
        return this._settings;
    }

    public get datasetControl(): IDatasetControl<ITaskViewData> {
        return this._datasetControl;
    }

    public get pcfContext(): IPcfContext {
        return this._pcfContext;
    }

    public async load(): Promise<IDatasetControlStore<ITaskViewData>> {
        const { store, fieldMapping, rootTaskId, hoursPerDay, ...views } = await this._getProps().onLoad(this);
        const provider = new TaskDataProvider({ store, formatting: this._pcfContext.formatting, fieldMapping, rootTaskId, hoursPerDay, defaultCreatePosition: this._getProps().defaultCreatePosition });
        provider.hooks.availableColumns.add(this._addPathColumn, HOOK_PRIORITY.core);
        //modules waiting for it add columns a user view may keep
        this.services.provide('provider', provider);
        //a task view is only ever opened on this task provider
        return { ...views, provider };
    }

    public get lifecycle(): IRuntimeLifecycle {
        return this._datasetControl.lifecycle;
    }

    public get loading(): IRuntimeLoading {
        return this._datasetControl.loading;
    }

    public get executor(): IRuntimeExecutor {
        return this._datasetControl.executor;
    }

    public get execute(): IRuntimeExecutor['execute'] {
        return this._datasetControl.execute;
    }

    public get parts(): IRuntimeParts<IRuntimePartMap> {
        return this._datasetControl.parts;
    }

    public get notifications(): IRuntimeNotifications {
        return this._datasetControl.notifications;
    }

    public getView(): ITaskView | undefined {
        return this._datasetControl.getView();
    }

    public getFieldMapping(): IFieldMapping {
        return this.getProvider().getFieldMapping();
    }

    public getProvider(): ITaskDataProvider {
        return this.services.get('provider');
    }

    public getLabels<T extends Labels>(set: ILabelSet<T>): ILabels<T> {
        return this._datasetControl.getLabels(set);
    }

    public isFlatList(): boolean {
        return this.services.find('taskTree')?.isFlatList() ?? false;
    }

    public setFlatList(isFlatList: boolean): void {
        this.services.find('taskTree')?.setFlatList(isFlatList);
    }

    public isCreationEnabled(): boolean {
        return !!this._getProps().enableCreation;
    }

    public isEditingEnabled(): boolean {
        return !!this._getProps().enableEditing;
    }

    public isDeletionEnabled(): boolean {
        return !!this._getProps().enableDeletion;
    }

    public isTaskLocked(taskId: string): boolean {
        const record = this.getProvider().getRecordsMap()[taskId];
        if (!record) {
            return true;
        }
        const locks = this._datasetControl.parts.find('grid')?.modules.find('editing')?.locks;
        return locks ? locks.isRowLocked(record) : !this.isEditingEnabled() || !record.isActive();
    }

    public getHoursPerDay(): number {
        return this.getProvider().getHoursPerDay();
    }

    public getRibbonCommands(commands: IUiCommand[]): IUiCommand[] {
        return commands.map(this._applyRibbonCommandUi);
    }

    /** Called as the mount goes. */
    public destroy(): void {
        this.services.destroy();
        this._savingChains.destroy();
    }

    private _applyRibbonCommandUi = (command: IUiCommand): IUiCommand => {
        const result = { ...command };
        this.hooks.ribbonCommandUi.apply(result);
        return result.commands ? { ...result, commands: result.commands.map(this._applyRibbonCommandUi) } : result;
    };

    private _addPathColumn = (columns: IColumn[], options?: IAvailableColumnOptions): void => {
        if (options?.entityName) {
            return;
        }
        if (!columns.some(column => column.name === PATH_COLUMN_NAME)) {
            columns.push({ name: PATH_COLUMN_NAME, displayName: this.getLabels(TASK_GRID_LABELS).get('taskGrid.path'), dataType: DataTypes.SingleLineText, isVirtual: true, visualSizeFactor: 300 });
        }
    };

    //ahead of the consumer's own commands
    private _addCommands = (commands: IRibbonCommand[]): void => {
        const labels = this.getLabels(TASK_GRID_LABELS);
        const selectedIds = this.getProvider().getSelectedRecordIds();
        const taskCommands: IRibbonCommand[] = [];
        if (this.isCreationEnabled()) {
            //not returned to keep New enabled while the task is created
            taskCommands.push({ id: 'new', label: labels.get('taskGrid.new'), icon: { name: 'Add' }, onExecute: () => { runQuietly(() => this.tasks.create()); } });
        }
        if (this.isEditingEnabled() && selectedIds.length > 0) {
            taskCommands.push({ id: 'edit', label: labels.get('taskGrid.edit'), icon: { name: 'Edit' }, onExecute: async () => { await this.tasks.open(selectedIds); } });
        }
        if (this.isDeletionEnabled() && selectedIds.length > 0) {
            taskCommands.push({ id: 'delete', label: labels.get('taskGrid.delete'), icon: { name: 'Delete' }, onExecute: () => this.tasks.delete(selectedIds) });
        }
        commands.unshift(...taskCommands);
        const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh);
        if (refresh?.onExecute) {
            //every module and hook loads afresh
            refresh.onExecute = () => this._datasetControl.reload();
        }
    };
}
