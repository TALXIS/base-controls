import { IEventSubscriber } from "@core";
import { createElement } from "react";
import { CellEditingStartedEvent, CellEditingStoppedEvent, CellEditRequestEvent, CellFocusedEvent, ColDef, EditableCallbackParams, GridApi } from "ag-grid-community";
import { DataTypes, EventEmitter, getValueType, IColumn, IEventEmitter, IParseResult, IRecord, IValueType } from "@talxis/client-libraries";
import { RequiredLevelEnum } from "@talxis/client-metadata";
import type { IGrid } from "../../runtime/grid";
import type { ICell } from "../../adapters/cell/root/Cell";
import { IColumnHeaderAdornment } from "../../adapters/column-header/root/ColumnHeaders";
import { IColumnHeader } from "../../adapters/column-header/root/ColumnHeader";
import { GRID_MODULE_PRIORITY } from "../priorities";
import { ITheme } from "@theme";
import { IGridStyles } from "../../runtime/theme";
import { Locks, ILocks } from "./Locks";
import { getGridEditingStyles } from "./styles";
import { LOCKED_RECORD_ROW_CLASS, RECORD_LOCK_COLUMN_KEY, RECORD_SAVE_COLUMN_KEY } from "./constants";
import { LockIndicatorCell } from "./adapters/record-lock-indicator-cell/LockIndicatorCell";
import { SELECTION_COLUMN_KEY } from "../row-selection/constants";
import { SaveSelectionCell } from "./adapters/record-save-selection-cell/SaveSelectionCell";
import { SaveIndicatorCell } from "./adapters/record-save-indicator-cell/SaveIndicatorCell";
import { FieldEditor } from "./adapters/cell/field-editor/FieldEditor";
import { InCellEditor } from "./adapters/cell/in-cell-editor/InCellEditor";
import type { GridMouseEventSuppressor } from "../../runtime/columns";
import { getColumnContext } from "../../runtime/columns/colDef";
import { getRowNode } from "../../adapters/row/getRowNode";
import { GRID_LABELS } from "../../labels";
import { DATASET_CONTROL_RIBBON_COMMAND_IDS } from "@controls/dataset-control/adapters/ribbon/DatasetControlRibbon";
import type { IRibbonCommand } from "@controls/ribbon";
import { GridUi } from "../../ui";

declare module "../../interfaces" {
    interface IGridModuleMap {
        /** Which cell the user is editing, whether an edit saves itself, and what is locked. */
        editing: IEditing;
    }
}


export interface IGridEditedCell {
    recordId: string;
    columnName: string;
}

export interface IEditingEvents {
    onEditedCellChanged: (previous: IGridEditedCell | undefined, next: IGridEditedCell | undefined) => void;
}

export interface IEditingParameters {
    grid: IGrid;
    enableAutoSave?: boolean;
}

/** Which cell the user is editing and the keys that start and end it. */
export interface IEditing {
    /** Subscribe to the editing events. */
    readonly events: IEventSubscriber<IEditingEvents>;
    /** Whether the user is editing this cell, in place or in the editor AG Grid opened. */
    isEditing(record: IRecord, columnName: string): boolean;
    /** Whether an edit saves its record straight away. */
    isAutoSaveEnabled(): boolean;
    /** Whether a column, a record's row or a cell is locked. */
    readonly locks: ILocks;
    /** Whether the user is editing this cell, counting an editor from the moment it is drawn. */
    isBeingEdited(cell: ICell): boolean;
    /** Whether this cell's value may be changed. */
    isEditorAvailable(record: IRecord | undefined, colDef: ColDef<IRecord>): boolean;
    /** The user stepped into what this cell draws. */
    start(cell: ICell): void;
    /** Ends the edit and brings the highlight back. */
    finish(cell: ICell): void;
    /** Reads text as a value of the column, the way the user's culture writes it. */
    parse(text: string, columnName: string): IParseResult<unknown>;
}

export class Editing implements IEditing {
    private _grid: IGrid;
    //by record and column, not by cell
    private _editedCell?: IGridEditedCell;
    private _recordsToSave = new Set<IRecord>();
    private _isAutoSaveEnabled: boolean;
    //by record, so the lock hooks run once per record rather than on every pass
    private _isLockedByRecord = new WeakMap<IRecord, boolean>();
    private _isRecordLockColumnVisible = false;
    public readonly events: IEventEmitter<IEditingEvents> = new EventEmitter<IEditingEvents>();
    public readonly locks: Locks;

    constructor(parameters: IEditingParameters) {
        this._grid = parameters.grid;
        this._isAutoSaveEnabled = !!parameters.enableAutoSave;
        this.locks = new Locks({ provider: this._grid.provider });
        this._addHooks();
        this._grid.keyboard.onKeyDown(event => this._onKeyDown(event));
        this._grid.services.observe('gridApi', gridApi => {
            gridApi.addEventListener('cellFocused', (event: CellFocusedEvent<IRecord>) => this._onCellFocused(event));
            //an editor AG Grid opens is an edit too
            gridApi.addEventListener('cellEditingStarted', this._onCellEditingStarted);
            gridApi.addEventListener('cellEditingStopped', this._onCellEditingStopped);
            gridApi.addEventListener('cellEditRequest', this._onCellEditRequest);
            gridApi.addEventListener('modelUpdated', () => this._syncRecordLockColumnVisibility());
            return this._provider.addEventListener('onRecordColumnValueChanged', this._onRecordColumnValueChanged);
        });
    }

    public isAutoSaveEnabled(): boolean {
        return this._isAutoSaveEnabled;
    }

    //an autosave leaves nothing for them to act on
    private _removeSaveCommands = (commands: IRibbonCommand[]): void => {
        const removedIds = new Set<string>([DATASET_CONTROL_RIBBON_COMMAND_IDS.save, DATASET_CONTROL_RIBBON_COMMAND_IDS.discard]);
        for (let index = commands.length - 1; index >= 0; index--) {
            if (removedIds.has(commands[index].id)) {
                commands.splice(index, 1);
            }
        }
    };

    public isBeingEdited(cell: ICell): boolean {
        //an editor was opened because the user asked to type here
        if (cell.takesInput() && !this._isOneClickEdit(cell.getColDef())) {
            return true;
        }
        return this.isEditing(cell.getRecord(), cell.getColumnName());
    }

    public isEditorAvailable(record: IRecord | undefined, colDef: ColDef<IRecord>): boolean {
        return !!record && !this.locks.isCellLocked(record, colDef.colId!);
    }

    public isEditing(record: IRecord, columnName: string): boolean {
        return this._editedCell?.recordId === record.getRecordId() && this._editedCell?.columnName === columnName;
    }

    public start(cell: ICell): void {
        this._setEditedCell({ recordId: cell.getRecord().getRecordId(), columnName: cell.getColumnName() });
    }

    public finish(cell: ICell): void {
        const gridApi = this._grid.services.find('gridApi');
        if (!gridApi) {
            return;
        }
        if (this._isEditorOpen(gridApi, cell)) {
            gridApi.stopEditing();
        }
        this._setEditedCell(undefined);
        this._returnFocus(gridApi, cell);
    }

    public parse(text: string, columnName: string): IParseResult<unknown> {
        const column = this._provider.getColumnsMap()[columnName];
        const type = column.dataType?.startsWith('Lookup.') ? { ...getValueType(column), references: this._getLookupReferences(columnName) } as IValueType : getValueType(column);
        return this._grid.pcfContext.formatting.parser.parse(text, type);
    }

    private _addHooks(): void {
        const columns = this._grid.columns;
        columns.hooks.definitions.add(this._onColumnDefinitions, GRID_MODULE_PRIORITY.editing);
        //after row selection has added its checkbox column
        columns.hooks.definitions.add(this._onSelectionColumnDefinitions, GRID_MODULE_PRIORITY.editingSelectionColumn);
        columns.addMouseEventSuppressor(this._isOneClickCellDoubleClick);
        columns.headers.hooks.adornments.add(this._onColumnHeaderAdornments, GRID_MODULE_PRIORITY.editing);
        this._grid.hooks.agGridOptions.add(result => {
            //AG Grid hands its own writes, such as a paste, over as `cellEditRequest`
            result.options.readOnlyEdit = true;
        }, GRID_MODULE_PRIORITY.editing);
        this._grid.theme.hooks.styles.add(this._onStyles, GRID_MODULE_PRIORITY.editing);
        this._grid.rows.addRowClass(LOCKED_RECORD_ROW_CLASS, ({ record }) => this._isRowLocked(record));
        if (this._isAutoSaveEnabled) {
            //after the DatasetControl's own commands
            const removeHook = this._grid.datasetControl.ribbon.hooks.commands.add(this._removeSaveCommands, GRID_MODULE_PRIORITY.editing);
            this._grid.lifecycle.events.addEventListener('onDestroyed', removeHook);
        }
    }

    private _onStyles = (result: IGridStyles, theme: ITheme): void => {
        result.styles.push(getGridEditingStyles(theme));
    };

    private _onColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        this.locks.clearColumnCache();
        const columns = this._grid.provider.getColumnsMap();
        for (const colDef of columnDefs) {
            const column = columns[colDef.colId!];
            if (!column) {
                continue;
            }
            colDef.cellEditor = FieldEditor;
            //a popup leaves the cell's own control drawn
            colDef.cellEditorSelector = params => this._isOneClickEdit(params.colDef) ? { component: InCellEditor, popup: true } : undefined;
            colDef.editable = this._hasEditor(column) && ((params: EditableCallbackParams<IRecord>) => this.isEditorAvailable(params.data, params.colDef));
            //AG Grid otherwise hands a filled number over as text
            colDef.useValueParserForImport = false;
            if (this._isColumnRequired(column)) {
                colDef.context = { ...colDef.context, isRequired: true };
            }
        }
        columnDefs.unshift(this._getRecordSaveColumnDefinition(), this._getRecordLockColumnDefinition());
    };

    //AG Grid takes the focus from the control when it cancels an editor
    private _isOneClickCellDoubleClick: GridMouseEventSuppressor = ({ column, event }) => {
        return event.type === 'dblclick' && !!column && this._isOneClickEdit(column.getColDef());
    };

    //the checkbox column reports the save in place of the save column
    private _onSelectionColumnDefinitions = (columnDefs: ColDef<IRecord>[]): void => {
        const selectionColDef = columnDefs.find(colDef => colDef.colId === SELECTION_COLUMN_KEY);
        if (!selectionColDef) {
            return;
        }
        selectionColDef.cellRenderer = SaveSelectionCell;
        const recordSaveColumnIndex = columnDefs.findIndex(colDef => colDef.colId === RECORD_SAVE_COLUMN_KEY);
        if (recordSaveColumnIndex !== -1) {
            columnDefs.splice(recordSaveColumnIndex, 1);
        }
    };

    /** The column a row reports its save in. */
    private _getRecordSaveColumnDefinition(): ColDef<IRecord> {
        return this._grid.columns.createUnboundColDef({
            colId: RECORD_SAVE_COLUMN_KEY,
            width: 40,
            lockPinned: true,
            lockPosition: 'left',
            resizable: false,
            sortable: false,
            pinned: 'left',
            suppressSizeToFit: true,
            suppressMovable: true,
            cellRenderer: SaveIndicatorCell,
        });
    }

    /** The column a record locked as a whole shows its lock in, shown only while there is one. */
    private _getRecordLockColumnDefinition(): ColDef<IRecord> {
        return this._grid.columns.createUnboundColDef({
            colId: RECORD_LOCK_COLUMN_KEY,
            width: 40,
            lockPinned: true,
            lockPosition: 'left',
            resizable: false,
            sortable: false,
            pinned: 'left',
            suppressSizeToFit: true,
            suppressMovable: true,
            //later pushes of the definitions keep the visibility set here
            initialHide: true,
            cellRenderer: LockIndicatorCell,
        });
    }

    private _onRecordColumnValueChanged = (record: IRecord): void => {
        const wasLocked = this._isLockedByRecord.get(record);
        this._isLockedByRecord.delete(record);
        const isLocked = this._isRowLocked(record);
        if (isLocked !== wasLocked) {
            this._grid.rows.refreshRowClasses([record]);
        }
        if (isLocked) {
            this._setRecordLockColumnVisible(true);
        }
        else if (this._isRecordLockColumnVisible) {
            this._syncRecordLockColumnVisibility();
        }
    };

    //the only pass over the rows, and it reads the cache
    private _syncRecordLockColumnVisibility(): void {
        let hasLockedRecord = false;
        this._gridApi.forEachNode(node => {
            if (!hasLockedRecord && node.data && this._isRowLocked(node.data)) {
                hasLockedRecord = true;
            }
        });
        this._setRecordLockColumnVisible(hasLockedRecord);
    }

    private _isRowLocked(record: IRecord): boolean {
        let isLocked = this._isLockedByRecord.get(record);
        if (isLocked === undefined) {
            isLocked = this.locks.isRowLocked(record);
            this._isLockedByRecord.set(record, isLocked);
        }
        return isLocked;
    }

    private _setRecordLockColumnVisible(isVisible: boolean): void {
        if (this._isRecordLockColumnVisible === isVisible) {
            return;
        }
        this._isRecordLockColumnVisible = isVisible;
        this._gridApi.setColumnsVisible([RECORD_LOCK_COLUMN_KEY], isVisible);
    }

    private _onColumnHeaderAdornments = (adornments: IColumnHeaderAdornment[], header: IColumnHeader): void => {
        if (!this.locks.isColumnLocked(header.getColDef().colId!)) {
            return;
        }
        adornments.push({
            key: 'lock',
            placement: 'suffix',
            onRender: () => createElement(GridUi.Cell.LockIcon, { message: this._grid.getLabels(GRID_LABELS).get('grid.columnLocked') }),
        });
    };

    private _onKeyDown(event: KeyboardEvent): void {
        const editedCell = this._getEditedCell();
        if (editedCell) {
            if (event.key === 'Escape') {
                this.finish(editedCell);
            }
            return;
        }
        if (!this._isEditStartKey(event)) {
            return;
        }
        if (!(event.target as HTMLElement | null)?.matches('.ag-cell')) {
            return;
        }
        const cell = this._getFocusedCell();
        if (!cell || !this._isOneClickEdit(cell.getColDef())) {
            return;
        }
        //AG Grid answers F2 by asking for an editor the column does not open
        event.preventDefault();
        event.stopPropagation();
        this.start(cell);
    }

    //Enter and space are left to navigation and row selection
    private _isEditStartKey(event: KeyboardEvent): boolean {
        if (event.key === 'F2') {
            return true;
        }
        return event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey;
    }

    private _hasEditor(column: IColumn): boolean {
        switch (true) {
            case column.dataType === DataTypes.File:
            case column.dataType === DataTypes.Image: {
                return false;
            }
        }
        return true;
    }

    private _isOneClickEdit(colDef: ColDef<IRecord>): boolean {
        return !!getColumnContext(colDef).oneClickEdit;
    }

    private _isColumnRequired(column: IColumn): boolean {
        switch (column.metadata?.RequiredLevel) {
            case RequiredLevelEnum.SystemRequired:
            case RequiredLevelEnum.ApplicationRequired: {
                return true;
            }
            default: {
                return false;
            }
        }
    }

    private _onCellFocused(event: CellFocusedEvent<IRecord>): void {
        if (!this._editedCell) {
            return;
        }
        const columnName = typeof event.column === 'string' ? event.column : event.column?.getColId();
        const record = getRowNode(event.api, event.rowIndex, event.rowPinned)?.data;
        if (record && columnName && this.isEditing(record, columnName)) {
            return;
        }
        this._setEditedCell(undefined);
    }

    private _onCellEditingStopped = (event: CellEditingStoppedEvent<IRecord>): void => {
        this._setEditedCell(undefined);
        //AG Grid does not measure an auto height row while its cell is edited
        if (event.colDef.autoHeight) {
            event.api.redrawRows({ rowNodes: [event.node] });
        }
    };

    private _onCellEditingStarted = (event: CellEditingStartedEvent<IRecord>): void => {
        if (event.data) {
            this._setEditedCell({ recordId: event.data.getRecordId(), columnName: event.column.getColId() });
        }
    };

    //what AG Grid writes itself: a paste, a cut, a fill or a cleared cell
    private _onCellEditRequest = (event: CellEditRequestEvent<IRecord>): void => {
        //an editor's value has already reached the record through its control
        if (event.source === 'edit' || !event.data) {
            return;
        }
        const columnName = event.column.getColId();
        if (!event.data.getDataProvider().getColumnsMap()[columnName]) {
            return;
        }
        //a fill hands over the value itself, even where that is text
        const isText = event.source !== 'rangeSvc' && typeof event.newValue === 'string';
        const result = isText ? this.parse(event.newValue, columnName) : { success: true as const, value: event.newValue };
        if (!result.success) {
            return;
        }
        event.data.setValue(columnName, result.value);
        this._saveOnceWritten(event.data);
    };

    //while grouped, the records are held by the providers of their groups
    private _getLookupReferences(columnName: string): ComponentFramework.EntityReference[] {
        const provider = this._grid.provider;
        return [provider, ...provider.getGroupedRecordDataProviders(true)].flatMap(source => source.getRecords()).flatMap(record => {
            const value = record.getValue(columnName);
            return Array.isArray(value) ? value : [];
        });
    }

    //one save per record once a paste or fill has written all its cells
    private _saveOnceWritten(record: IRecord): void {
        if (!this._isAutoSaveEnabled) {
            return;
        }
        if (this._recordsToSave.size === 0) {
            queueMicrotask(() => {
                const records = [...this._recordsToSave];
                this._recordsToSave.clear();
                records.forEach(record => record.save());
            });
        }
        this._recordsToSave.add(record);
    }

    private _setEditedCell(editedCell: IGridEditedCell | undefined): void {
        const previous = this._editedCell;
        if (editedCell?.recordId === previous?.recordId && editedCell?.columnName === previous?.columnName) {
            return;
        }
        this._editedCell = editedCell;
        this.events.dispatchEvent('onEditedCellChanged', previous, editedCell);
    }

    private _getEditedCell(): ICell | undefined {
        return this._cells.getCells().find(cell => this._editedCell?.recordId === cell.getRecord().getRecordId()
            && this._editedCell?.columnName === cell.getColumnName());
    }

    private _getFocusedCell(): ICell | undefined {
        const gridApi = this._grid.services.find('gridApi');
        const focusedCell = gridApi?.getFocusedCell();
        if (!gridApi || !focusedCell) {
            return undefined;
        }
        const record = getRowNode(gridApi, focusedCell.rowIndex, focusedCell.rowPinned)?.data;
        return record ? this._cells.getCell(record, focusedCell.column.getColId()) : undefined;
    }

    private _isEditorOpen(gridApi: GridApi<IRecord>, cell: ICell): boolean {
        return gridApi.getEditingCells().some(editing => editing.rowIndex === cell.getNode()?.rowIndex
            && editing.colId === cell.getColumnName());
    }

    //deferred: focus set during an editor's teardown is lost to the document
    private _returnFocus(gridApi: GridApi<IRecord>, cell: ICell): void {
        const rowIndex = cell.getNode()?.rowIndex;
        if (rowIndex === null || rowIndex === undefined) {
            return;
        }
        const targetIndex = Math.max(Math.min(rowIndex + this._getRowsMoved(gridApi), gridApi.getDisplayedRowCount() - 1), 0);
        setTimeout(() => {
            gridApi.ensureIndexVisible(targetIndex);
            gridApi.setFocusedCell(targetIndex, cell.getColumnName());
            //a range does not follow the focus
            if (gridApi.getGridOption('cellSelection')) {
                gridApi.clearCellSelection();
                gridApi.addCellRange({ rowStartIndex: targetIndex, rowEndIndex: targetIndex, columns: [cell.getColumnName()] });
            }
        });
    }

    private _getRowsMoved(gridApi: GridApi<IRecord>): number {
        const keyPress = this._grid.keyboard.getKeyBeingPressed();
        if (keyPress?.key !== 'Enter' || !gridApi.getGridOption('enterNavigatesVerticallyAfterEdit')) {
            return 0;
        }
        return keyPress.shiftKey ? -1 : 1;
    }

    private get _cells() {
        return this._grid.cells;
    }

    private get _gridApi(): GridApi<IRecord> {
        return this._grid.services.get('gridApi');
    }

    private get _provider() {
        return this._grid.provider;
    }
}
