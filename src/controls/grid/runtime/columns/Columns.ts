import { CellDoubleClickedEvent, ColDef, Column, EditableCallbackParams, ProcessUnpinnedColumnsParams, SuppressHeaderKeyboardEventParams, SuppressKeyboardEventParams, ValueFormatterParams, ValueGetterParams } from "ag-grid-community";
import { DataProvider, DataTypes, EventEmitter, IColumn, IDataProvider, IEventEmitter, IRecord } from "@talxis/client-libraries";
import deepEqual from 'fast-deep-equal/es6';
import { HookRegistry, IAlignment, IEventSubscriber, IHookPoint } from "@core";
import { CellFieldRenderer } from "../../adapters/cells/field-cell-renderer/CellFieldRenderer";
import { IGridField } from "../fields";
import { ColumnHeaderRenderer } from "../../adapters/column-header/ColumnHeaderRenderer";
import { IGridColDef, IGridColumnContext } from "./colDef";
import { IGridServiceRegistry } from "..";
import { GridColumnHeaders, IGridColumnHeaders } from "../../adapters/column-header/root/GridColumnHeaders";
import { CellEmptyRenderer } from "../../adapters/cells/empty-cell-renderer/CellEmptyRenderer";

/** What a column is worth when it does not say. */
export const DEFAULT_COLUMN_WIDTH = 200;

/** How narrow the user may drag a column. */
const MIN_COLUMN_WIDTH = 40;

//what AG Grid keeps of the scrolling part when it unpins columns
const MIN_SCROLLING_WIDTH = 50;

/** The key the save column takes. */

/** A hook over the column definitions the grid is about to be given. */
export type GridColumnDefinitionsHook = (columnDefs: ColDef<IRecord>[]) => void;

export interface IGridColumnsParameters {
    services: IGridServiceRegistry;
}

export interface IGridColumnsEvents {
    /** A record's cell was double-clicked, whether or not the record then opens. */
    onCellDoubleClicked: (record: IRecord, columnName: string) => void;
    /** The user resized or moved a column, and the provider holds the result. */
    onColumnsChanged: (columns: IColumn[]) => void;
}

export interface IGridColumnsHooks {
    /** The column definitions. */
    readonly columnDefinitions: IHookPoint<GridColumnDefinitionsHook>;
}

/** The columns the grid gives AG Grid. */
export interface IGridColumns {
    readonly events: IEventSubscriber<IGridColumnsEvents>;
    /** What a column header offers, assembled from what the modules added. */
    readonly headers: IGridColumnHeaders;
    readonly hooks: IGridColumnsHooks;
    /** Makes a column bound to no provider column, with the grid's defaults; `colDef` wins. */
    createUnboundColDef(colDef: IGridColDef & { colId: string }): IGridColDef;
    /** The definitions the grid is to be given, after every module has had its say. */
    getColumnDefinitions(): ColDef<IRecord>[];
    /** Writes the provider's columns through `update` and fires `onColumnsChanged`. */
    updateColumns(update: (column: IColumn) => IColumn): void;
}

export class GridColumns implements IGridColumns {
    private _services: IGridServiceRegistry;
    public readonly hooks = {
        columnDefinitions: new HookRegistry<GridColumnDefinitionsHook>(),
    };
    private _headers: IGridColumnHeaders;
    public readonly events: IEventEmitter<IGridColumnsEvents> = new EventEmitter<IGridColumnsEvents>();

    constructor(parameters: IGridColumnsParameters) {
        this._services = parameters.services;
        this._headers = new GridColumnHeaders({ services: parameters.services });
        this._services.get('grid').hooks.agGridInitialOptions.add(result => result.options.processUnpinnedColumns = this._onProcessUnpinnedColumns);
    }

    public get headers(): IGridColumnHeaders {
        return this._headers;
    }

    public getColumnDefinitions(): ColDef<IRecord>[] {
        const columnDefs = this._provider.getColumns().filter(column => !column.isHidden).map(column => this._getColumnDefinition(column));
        this.hooks.columnDefinitions.apply(columnDefs);
        return columnDefs;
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
        const editing = this._services.get('grid').modules.find('editing');
        return {
            headerName: '',
            headerComponent: ColumnHeaderRenderer,
            cellRenderer: CellEmptyRenderer,
            valueGetter: () => null,
            valueFormatter: () => '',
            suppressKeyboardEvent: (params: SuppressKeyboardEventParams<IRecord>) => this._isKeyTheControlsOwn(params),
            suppressHeaderKeyboardEvent: (params: SuppressHeaderKeyboardEventParams<IRecord>) => this._isKeyTheHeadersOwn(params),
            editable: !!colDef.cellEditor && !!editing && ((params: EditableCallbackParams<IRecord>) => editing.isEditorAvailable(params.data, params.colDef)),
            ...colDef,
        };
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
            headerComponent: ColumnHeaderRenderer,
            cellRenderer: CellFieldRenderer,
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
        if (this._settings.isNavigationEnabled() && !this._services.get('grid').modules.find('editing')) {
            this._services.get('grid').openRecord({ record: record, reference: record.getNamedReference() });
        }
    }

    /** The field AG Grid is asking about, as something to ask. */
    private _getField(record: IRecord, columnName: string): IGridField {
        return this._services.get('fields').get(record, columnName);
    }

    private get _settings() {
        return this._services.get('settings');
    }

    private get _provider(): IDataProvider {
        return this._services.get('provider');
    }
}
