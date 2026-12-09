import { CellDoubleClickedEvent, ColDef, Column, EditableCallbackParams, ProcessUnpinnedColumnsParams, SuppressHeaderKeyboardEventParams, SuppressKeyboardEventParams, SuppressMouseEventHandlingParams, ValueFormatterParams, ValueGetterParams } from "ag-grid-community";
import { DataProvider, DataTypes, EventEmitter, IColumn, IDataProvider, IEventEmitter, IRecord } from "@talxis/client-libraries";
import deepEqual from 'fast-deep-equal/es6';
import { HookRegistry, IAlignment, IEventSubscriber, IHookPoint, HOOK_PRIORITY } from "@core";
import { FieldRenderer } from "../../adapters/cell/field-renderer/FieldRenderer";
import { IGridField } from "../fields";
import { HeaderRenderer } from "../../adapters/column-header/renderer/HeaderRenderer";
import { IGridColDef, IGridColumnContext } from "./colDef";
import type { IGrid } from "../grid";
import { ColumnHeaders, IColumnHeaders } from "../../adapters/column-header/root/ColumnHeaders";
import { EmptyRenderer } from "../../adapters/cell/empty-renderer/EmptyRenderer";

/** What a column is worth when it does not say. */
export const DEFAULT_COLUMN_WIDTH = 200;

/** How narrow the user may drag a column. */
const MIN_COLUMN_WIDTH = 40;

//what AG Grid keeps of the scrolling part when it unpins columns
const MIN_SCROLLING_WIDTH = 50;

/** The key the save column takes. */

/** A hook over the column definitions the grid is about to be given. */
export type GridColumnDefinitionsHook = (columnDefs: ColDef<IRecord>[]) => void;

/** Whether a mouse event in a cell is kept from AG Grid's own handling, such as row-click selection. */
export type GridMouseEventSuppressor = (params: SuppressMouseEventHandlingParams<IRecord>) => boolean;

export interface IColumnsParameters {
    grid: IGrid;
}

export interface IColumnsEvents {
    /** A record's cell was double-clicked, whether or not the record then opens. */
    onCellDoubleClicked: (record: IRecord, columnName: string) => void;
    /** The user resized or moved a column, and the provider holds the result. */
    onColumnsChanged: (columns: IColumn[]) => void;
}

export interface IColumnsHooks {
    /** The column definitions. */
    readonly definitions: IHookPoint<GridColumnDefinitionsHook>;
}

/** The columns the grid gives AG Grid. */
export interface IColumns {
    readonly events: IEventSubscriber<IColumnsEvents>;
    /** What a column header offers, assembled from what the modules added. */
    readonly headers: IColumnHeaders;
    readonly hooks: IColumnsHooks;
    /** Makes a column bound to no provider column, with the grid's defaults; `colDef` wins. */
    createUnboundColDef(colDef: IGridColDef & { colId: string }): IGridColDef;
    /** Applies to every column, including those a consumer's hooks add, and keeps each column's own check. */
    addMouseEventSuppressor(isSuppressed: GridMouseEventSuppressor): () => void;
    /** The definitions the grid is to be given, after every module has had its say. */
    getColumnDefinitions(): ColDef<IRecord>[];
    /** Writes the provider's columns through `update` and fires `onColumnsChanged`. */
    updateColumns(update: (column: IColumn) => IColumn): void;
}

export class Columns implements IColumns {
    private _grid: IGrid;
    public readonly hooks = {
        definitions: new HookRegistry<GridColumnDefinitionsHook>(),
    };
    private _headers: IColumnHeaders;
    private _mouseEventSuppressors: GridMouseEventSuppressor[] = [];
    public readonly events: IEventEmitter<IColumnsEvents> = new EventEmitter<IColumnsEvents>();

    constructor(parameters: IColumnsParameters) {
        this._grid = parameters.grid;
        this._headers = new ColumnHeaders({ provider: parameters.grid.provider, fluentTheme: parameters.grid.fluentTheme });
        this._grid.hooks.agGridInitialOptions.add(result => result.options.processUnpinnedColumns = this._onProcessUnpinnedColumns, HOOK_PRIORITY.core);
    }

    public get headers(): IColumnHeaders {
        return this._headers;
    }

    public getColumnDefinitions(): ColDef<IRecord>[] {
        const columnDefs = this._provider.getColumns().filter(column => !column.isHidden).map(column => this._getColumnDefinition(column));
        this.hooks.definitions.apply(columnDefs);
        return this._mouseEventSuppressors.length === 0 ? columnDefs : columnDefs.map(columnDef => this._withMouseEventSuppressors(columnDef));
    }

    public addMouseEventSuppressor(isSuppressed: GridMouseEventSuppressor): () => void {
        this._mouseEventSuppressors.push(isSuppressed);
        return () => this._mouseEventSuppressors = this._mouseEventSuppressors.filter(suppressor => suppressor !== isSuppressed);
    }

    public updateColumns(update: (column: IColumn) => IColumn): void {
        this._provider.setColumns(this._provider.getColumns().map(update));
        this.events.dispatchEvent('onColumnsChanged', this._provider.getColumns());
    }

    //nearest the scrolling part first, skipping what a definition pins
    private _onProcessUnpinnedColumns = (params: ProcessUnpinnedColumnsParams<IRecord>): Column[] => {
        const leftColumns = params.api.getDisplayedLeftColumns();
        const pinnedWidth = [...leftColumns, ...params.api.getDisplayedRightColumns()].reduce((width, column) => width + column.getActualWidth(), 0);
        let overflow = pinnedWidth - (params.viewportWidth - MIN_SCROLLING_WIDTH);
        const unpinned: Column[] = [];
        for (const column of [...leftColumns].reverse()) {
            if (overflow <= 0) {
                break;
            }
            if (column.getColDef().pinned == null) {
                unpinned.push(column);
                overflow -= column.getActualWidth();
            }
        }
        return unpinned;
    };

    public createUnboundColDef(colDef: IGridColDef & { colId: string }): IGridColDef {
        const editing = this._grid.modules.find('editing');
        return {
            headerName: '',
            headerComponent: HeaderRenderer,
            cellRenderer: EmptyRenderer,
            valueGetter: () => null,
            valueFormatter: () => '',
            suppressKeyboardEvent: (params: SuppressKeyboardEventParams<IRecord>) => this._isKeyTheControlsOwn(params),
            suppressHeaderKeyboardEvent: (params: SuppressHeaderKeyboardEventParams<IRecord>) => this._isKeyTheHeadersOwn(params),
            editable: !!colDef.cellEditor && !!editing && ((params: EditableCallbackParams<IRecord>) => editing.isEditorAvailable(params.data, params.colDef)),
            ...colDef,
        };
    }

    private _withMouseEventSuppressors(columnDef: ColDef<IRecord>): ColDef<IRecord> {
        const isSuppressedByColumn: GridMouseEventSuppressor | undefined = columnDef.cellRendererParams?.suppressMouseEventHandling;
        const suppressMouseEventHandling: GridMouseEventSuppressor = params => !!isSuppressedByColumn?.(params) || this._mouseEventSuppressors.some(isSuppressed => isSuppressed(params));
        return { ...columnDef, cellRendererParams: { ...columnDef.cellRendererParams, suppressMouseEventHandling } };
    }

    private _getAlignment(column: IColumn): IAlignment {
        switch (true) {
            case column.name === DataProvider.CONST.RIBBON_BUTTONS_COLUMN_NAME:
            case column.dataType === DataTypes.WholeNone:
            case column.dataType === DataTypes.Decimal:
            case column.dataType === DataTypes.Currency: {
                return 'right';
            }
        }
        return 'left';
    }

    private _getColumnDefinition(column: IColumn): ColDef<IRecord> {
        return {
            colId: column.name,
            field: column.name as any,
            headerName: column.displayName,
            //the width and the flex are the column layout's
            initialWidth: column.visualSizeFactor ?? DEFAULT_COLUMN_WIDTH,
            minWidth: MIN_COLUMN_WIDTH,
            lockPinned: true,
            autoHeaderHeight: true,
            context: this._getColumnContext(column),
            suppressKeyboardEvent: (params: SuppressKeyboardEventParams<IRecord>) => this._isKeyTheControlsOwn(params),
            suppressHeaderKeyboardEvent: (params: SuppressHeaderKeyboardEventParams<IRecord>) => this._isKeyTheHeadersOwn(params),
            equals: (valueA: any, valueB: any) => deepEqual(valueA ?? null, valueB ?? null),
            headerComponent: HeaderRenderer,
            cellRenderer: FieldRenderer,
            valueGetter: (params: ValueGetterParams<IRecord>) => this._getValue(params.data, column.name),
            valueFormatter: (params: ValueFormatterParams<IRecord>) => this._getFormattedValue(params.data, column.name),
            onCellDoubleClicked: (event: CellDoubleClickedEvent<IRecord>) => this._onCellDoubleClick(event),
        };
    }

    /** What the grid's cells and header read about this column. */
    private _getColumnContext(column: IColumn): IGridColumnContext {
        return {
            alignment: this._getAlignment(column),
            isPrimary: !!column.isPrimary,
            isRowResizable: this._isLongText(column),
        };
    }

    /** Whether the column holds text that runs over more than one line. */
    private _isLongText(column: IColumn): boolean {
        return column.dataType === DataTypes.Multiple || column.dataType === DataTypes.SingleLineTextArea;
    }

    /** Whether a key press on a header belongs to the header. */
    private _isKeyTheHeadersOwn(params: SuppressHeaderKeyboardEventParams<IRecord>): boolean {
        //the header answers Enter the way it answers a click
        return params.event.key === 'Enter';
    }

    /** Whether a key press belongs to the control it was pressed in. */
    private _isKeyTheControlsOwn(params: SuppressKeyboardEventParams<IRecord>): boolean {
        const target = params.event.target as HTMLElement | null;
        const key = params.event.key;
        //the browser turns these keys on a button into a click
        if (target?.matches('button, [role="switch"], [role="checkbox"], [role="radio"]')) {
            return key === 'Enter' || key === ' ';
        }
        //AG Grid already leaves keys in an open editor alone
        if (params.editing) {
            return false;
        }
        if (!target?.matches('input, textarea, [contenteditable="true"]')) {
            return false;
        }
        if (params.event.ctrlKey || params.event.metaKey) {
            return ['a', 'c', 'v', 'x'].includes(key.toLowerCase());
        }
        //space selects the row everywhere else
        return [' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Backspace', 'Delete'].includes(key);
    }

    /** What AG Grid compares to decide whether a cell needs redrawing. */
    private _getValue(record: IRecord | undefined, columnName: string): any {
        return record ? this._getField(record, columnName).getValue() : null;
    }

    /** What a cell shows when it is not rendering a control of its own. */
    private _getFormattedValue(record: IRecord | undefined, columnName: string): string {
        return record ? this._getField(record, columnName).getFormattedValue() ?? '' : '';
    }

    /** Navigation on a double click. */
    private _onCellDoubleClick(event: CellDoubleClickedEvent<IRecord>): void {
        const record = event.data;
        //a row with no record of its own stands for nothing to open
        if (!record) {
            return;
        }
        const columnName = event.colDef.colId!;
        this.events.dispatchEvent('onCellDoubleClicked', record, columnName);
        if (this._settings.isNavigationEnabled() && !this._grid.modules.find('editing')) {
            this._grid.openRecord({ record: record, reference: record.getNamedReference() });
        }
    }

    /** The field AG Grid is asking about, as something to ask. */
    private _getField(record: IRecord, columnName: string): IGridField {
        return this._grid.fields.get(record, columnName);
    }

    private get _settings() {
        return this._grid.settings;
    }

    private get _provider(): IDataProvider {
        return this._grid.provider;
    }
}
