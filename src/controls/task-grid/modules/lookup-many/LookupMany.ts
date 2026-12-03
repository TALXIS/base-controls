import type { ColDef, SuppressKeyboardEventParams } from "ag-grid-community";
import { DataTypes, EventEmitter, IAvailableColumnOptions, IColumn, IDataProvider, IInternalDataProvider, IRawRecord, IRecord, IRecordSaveOperationResult, isQuickFindMatch, LookupCondition, Operators, unwrapConditionValue } from "@talxis/client-libraries";
import type { GridColumnMenuSectionsHook, IGrid } from "@controls/grid";
import { ErrorHelper, IEventSubscriber } from "@core";
import { type LabelsOf } from "@labels";
import type { ITaskColumnMatcher, ITaskDataProvider } from "../../runtime/provider";
import type { ITaskRuntime } from "../../runtime";
import type { ITaskGridServiceMap } from "../../services";
import { TASK_GRID_PRIORITY } from "../../priorities";
import { TaskColumnValues } from "../../runtime/column-values";
import { LOOKUP_MANY_LABELS } from "./labels";
import { LookupManyCell } from "./adapters/lookup-many-cell";
import { LookupManyCellEditor } from "./adapters/lookup-many-cell-editor";
import { LookupManyColumnHeader } from "./adapters/lookup-many-column-header";
import type { ILookupManyUiEditorPopupComponents, ILookupManyUiFilterComponents, ILookupManyUiPillsComponents, ILookupManyUiSelectComponents } from "./ui";

type Reference = ComponentFramework.EntityReference;
type Condition = ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression;

const FILTER_OPERATORS = [
    Operators.Equal, Operators.DoesNotEqual, Operators.ContainValues, Operators.DoesNotContainValues, Operators.ContainsData, Operators.DoesNotContainData,
    Operators.Like, Operators.NotLike, Operators.BeginsWith, Operators.DoesNotBeginWith, Operators.EndsWith, Operators.DoesNotEndWith,
].map(operator => operator.Value);

/** How a lookup-many column draws its records. */
export type LookupManyAppearance =
    | { type: 'plain' }
    | { type: 'colorful'; /** The record field holding each pill's colour; `color` when left out. */ colorPropertyName?: string }
    | { type: 'people'; /** The record field holding each person's picture; `imageurl` when left out. */ imageUrlPropertyName?: string };

/** One lookup-many column, as the module's `columns` maps it. */
export interface ILookupManyColumn {
    displayName: string;
    /** The entity the column's records are of. */
    entityName: string;
    /** Plain when left out. */
    appearance?: LookupManyAppearance;
}

/** The cell a lookup-many option provider is created for. */
export interface ILookupManyOptionsParameters<TColumn extends ILookupManyColumn = ILookupManyColumn> {
    /** Missing when the records are offered for a filter. */
    record?: IRecord;
    column: IColumn;
    /** What the module's `columns` maps the column to. */
    settings: TColumn;
    taskRuntime: ITaskRuntime;
}

/** Where lookup-many values are kept. */
export interface ILookupManyStore<TColumn extends ILookupManyColumn = ILookupManyColumn> {
    /** Every mapped column's references of these tasks, by task id and column name. */
    loadValues(taskIds: string[]): Promise<Map<string, { [columnName: string]: Reference[] }>>;
    saveValue(taskId: string, columnName: string, value: Reference[]): Promise<void>;
    /** A provider over the records the column can take, `undefined` for a read-only cell. */
    createOptionsProvider(parameters: ILookupManyOptionsParameters<TColumn>): IDataProvider | undefined;
    /** Called as the lookup-many columns go. */
    destroy?(): void;
}

/** The replaceable parts of what the lookup-many columns draw, by the piece they belong to. */
export interface ILookupManyComponents {
    /** The records in a cell. */
    cell?: Partial<ILookupManyUiPillsComponents>;
    /** The picker a cell is edited in. */
    editor?: Partial<ILookupManyUiSelectComponents>;
    /** The box the editor pops out in over the cell. */
    editorPopup?: Partial<ILookupManyUiEditorPopupComponents>;
    /** A column's filter callout. */
    filter?: Partial<ILookupManyUiFilterComponents>;
}

export interface ILookupManyParameters<TColumn extends ILookupManyColumn = ILookupManyColumn> {
    /** The lookup-many columns by name. */
    columns: { [columnName: string]: TColumn };
    createStore: (taskRuntime: ITaskRuntime) => ILookupManyStore<TColumn>;
    components?: ILookupManyComponents;
}

export interface ILookupManyEvents {
    /** The column whose filter callout is open changed. */
    onFilterChanged: (columnName: string | undefined) => void;
}

/** The `lookupMany` module with the columns it maps and their values. */
export interface ILookupMany {
    readonly events: IEventSubscriber<ILookupManyEvents>;
    readonly components: ILookupManyComponents;
    getColumn(columnName: string): ILookupManyColumn | undefined;
    /** The task's references in the column, none until the first load. */
    getValue(taskId: string, columnName: string): Reference[];
    /** What the last load threw, until the next one starts. */
    getError(): unknown;
    /** Loads the tasks' references again, every loaded task's when none are given. */
    reload(taskIds?: string[]): Promise<void>;
    /** A provider over the records the column can take for a task or a filter. */
    createOptionsProvider(record: IRecord | undefined, column: IColumn): IDataProvider | undefined;
    /** The column's condition in the tasks' filter, if any. */
    getFilterCondition(columnName: string): Condition | undefined;
    /** Replaces the column's condition in the tasks' filter, removing it with `null`. */
    setFilterCondition(columnName: string, condition: Condition | null): void;
    /** Which column's filter callout is open, if any. */
    getOpenFilter(): string | undefined;
    openFilter(columnName: string): void;
    closeFilter(): void;
    /** Called as the mount goes. */
    destroy(): void;
}

//the picker's own keys while it is open
const PICKER_KEYS = new Set(['Enter', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']);

/** Columns holding several related records, drawn as pills and picked in a pop-out editor. */
export class LookupMany<TColumn extends ILookupManyColumn = ILookupManyColumn> implements ILookupMany {
    public events = new EventEmitter<ILookupManyEvents>();
    public readonly components: ILookupManyComponents;
    private _taskRuntime: ITaskRuntime;
    private _parameters: ILookupManyParameters<TColumn>;
    private _store: ILookupManyStore<TColumn>;
    private _values: TaskColumnValues;
    private _openFilter?: string;

    constructor(taskRuntime: ITaskRuntime, parameters: ILookupManyParameters<TColumn>) {
        this._taskRuntime = taskRuntime;
        this._parameters = parameters;
        this.components = parameters.components ?? {};
        this._store = parameters.createStore(taskRuntime);
        this._values = new TaskColumnValues({
            taskRuntime,
            columnNames: () => Object.keys(parameters.columns),
            load: this._loadValues,
            errorMessage: () => this._labels.get('lookupMany.loadLookupManyFailed'),
        });
        taskRuntime.services.observe('provider', this._onProviderAvailable);
        taskRuntime.services.get('datasetControl').parts.observe('grid', this._onGridAvailable);
    }

    private get _labels(): LabelsOf<typeof LOOKUP_MANY_LABELS> {
        return this._taskRuntime.getLabels(LOOKUP_MANY_LABELS);
    }

    public getColumn(columnName: string): TColumn | undefined {
        return this._parameters.columns[columnName];
    }

    public getValue(taskId: string, columnName: string): Reference[] {
        const provider = this._taskRuntime.getProvider();
        const record = provider.getRecordsMap()[taskId];
        //a record reads only the columns the view has
        return (record && provider.getColumnsMap()[columnName] ? record.getValue(columnName) : null) ?? [];
    }

    public getError(): unknown {
        return this._values.getError();
    }

    public reload(taskIds?: string[]): Promise<void> {
        return this._values.reload(taskIds);
    }

    public getFilterCondition(columnName: string): Condition | undefined {
        return this._taskRuntime.getProvider().getFiltering()?.conditions.find(condition => condition.attributeName === columnName);
    }

    public setFilterCondition(columnName: string, condition: Condition | null): void {
        const provider: IDataProvider = this._taskRuntime.getProvider();
        const filtering = provider.getFiltering();
        const conditions = (filtering?.conditions ?? []).filter(existing => existing.attributeName !== columnName);
        (provider as IInternalDataProvider).executeWithUnsavedChangesBlocker(() => {
            provider.setFiltering({ filterOperator: filtering?.filterOperator ?? 0, filters: filtering?.filters ?? [], conditions: condition ? [...conditions, condition] : conditions });
            provider.refresh();
        });
    }

    public getOpenFilter(): string | undefined {
        return this._openFilter;
    }

    public openFilter(columnName: string): void {
        this._openFilter = columnName;
        this.events.dispatchEvent('onFilterChanged', columnName);
    }

    public closeFilter(): void {
        this._openFilter = undefined;
        this.events.dispatchEvent('onFilterChanged', undefined);
    }

    public createOptionsProvider(record: IRecord | undefined, column: IColumn): IDataProvider | undefined {
        const settings = this.getColumn(column.name);
        return settings && this._store.createOptionsProvider({ record, column, settings, taskRuntime: this._taskRuntime });
    }

    public destroy(): void {
        this._store.destroy?.();
    }

    private _onProviderAvailable = (provider: ITaskDataProvider): (() => void) => {
        const removers = [
            provider.hooks.availableColumns.add(this._addColumns),
            provider.addColumnHandler({ isHandledColumn: columnName => !!this.getColumn(columnName), saveValue: this._saveValue }),
            provider.addColumnMatcher(this._matcher),
        ];
        return () => removers.forEach(remove => remove());
    };

    private _matcher: ITaskColumnMatcher = {
        isHandledColumn: columnName => !!this.getColumn(columnName),
        isMatchingCondition: (record, condition) => {
            const value: Reference[] = record.getValue(condition.attributeName) ?? [];
            return new LookupCondition().isValid({ value, formattedValue: value.map(reference => reference.name).join(', ') }, unwrapConditionValue(condition));
        },
        isMatchingSearch: (record, columnName, searchQuery) => (record.getValue(columnName) as Reference[] | null ?? []).some(reference => isQuickFindMatch(reference.name, searchQuery)),
    };

    //a task the store leaves out holds none
    private _loadValues = async (taskIds: string[]): Promise<Map<string, IRawRecord>> => {
        const loaded = await this._store.loadValues(taskIds);
        const empty = Object.fromEntries(Object.keys(this._parameters.columns).map(columnName => [columnName, []]));
        return new Map(taskIds.map(taskId => [taskId, { ...empty, ...loaded.get(taskId) }]));
    };

    private _saveValue = async (record: IRecord, column: IColumn, value: unknown): Promise<IRecordSaveOperationResult> => {
        const recordId = record.getRecordId();
        try {
            await this._store.saveValue(recordId, column.name, (value as Reference[] | null) ?? []);
            return { recordId, success: true, fields: [column.name] };
        }
        catch (error) {
            return { recordId, success: false, fields: [column.name], errors: [{ message: ErrorHelper.getMessageFromError(error), fieldName: column.name }] };
        }
    };

    private _addColumns = (columns: IColumn[], options?: IAvailableColumnOptions): void => {
        if (options?.entityName) {
            return;
        }
        for (const [name, settings] of Object.entries(this._parameters.columns)) {
            if (!columns.some(column => column.name === name)) {
                columns.push({
                    name,
                    displayName: settings.displayName,
                    dataType: DataTypes.LookupSimple,
                    isVirtual: true,
                    visualSizeFactor: 200,
                    //the grid's filtering resolves a lookup condition's ids through the targets
                    metadata: { IsValidForUpdate: true, SupportedFilterConditionOperators: FILTER_OPERATORS, Targets: [settings.entityName] } as IColumn['metadata'],
                });
            }
        }
    };

    //after the editing module whose editor this replaces
    private _onGridAvailable = (grid: IGrid): void => {
        const columns = (grid as IGrid<ITaskGridServiceMap>).services.get('columns');
        columns.hooks.columnDefinitions.add(this._onColumnDefinitions, TASK_GRID_PRIORITY.tree + 20);
        columns.headers.hooks.menuSections.add(this._onMenuSections, Number.MAX_SAFE_INTEGER);
    };

    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        for (const colDef of columnDefs) {
            if (!this.getColumn(colDef.colId!)) {
                continue;
            }
            colDef.cellRenderer = LookupManyCell;
            colDef.cellEditor = LookupManyCellEditor;
            colDef.headerComponent = LookupManyColumnHeader;
            colDef.cellEditorPopup = true;
            colDef.cellEditorPopupPosition = 'over';
            colDef.suppressKeyboardEvent = this._suppressKeyboardEvent;
        }
    };

    //the grid's own callout cannot pick these records
    private _onMenuSections: GridColumnMenuSectionsHook = (sections, header) => {
        const columnName = header.getColDef().colId!;
        if (!this.getColumn(columnName)) {
            return;
        }
        const filterCommand = sections.find(section => section.key === 'filtering')?.commands.find(command => command.key === 'filter');
        if (filterCommand) {
            filterCommand.onExecute = () => this.openFilter(columnName);
        }
    };

    private _suppressKeyboardEvent = (params: SuppressKeyboardEventParams<IRecord>): boolean => {
        return params.editing && PICKER_KEYS.has(params.event.key);
    };
}

declare module "@controls/dataset-control/runtime/interfaces" {
    interface IDatasetControlModuleMap {
        /** Columns holding several related records. */
        lookupMany: ILookupMany;
    }
}
