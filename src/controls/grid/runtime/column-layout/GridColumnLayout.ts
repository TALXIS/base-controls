import { Column, ColumnMovedEvent, ColumnResizedEvent, ColumnState, GridApi } from "ag-grid-community";
import { IColumn, IDataProvider, IRecord } from "@talxis/client-libraries";
import { IGridServiceRegistryInternal } from "..";
import { DEFAULT_COLUMN_WIDTH } from "../columns/GridColumns";
import { getColumnContext } from "../columns/colDef";
import { listenToGridApi } from "../grid/listenToGridApi";

export interface IGridColumnLayoutParameters {
    services: IGridServiceRegistryInternal;
}

/** Lays out column widths and writes the user's resizes back to the provider. */
export class GridColumnLayout {
    private _services: IGridServiceRegistryInternal;
    /** What the widths were last laid out for so a user's drag outlives a reload. */
    private _layoutKey?: string;
    //once the user drags, every column keeps the width it had on screen
    private _fixedWidths = new Map<string, number>();

    constructor(parameters: IGridColumnLayoutParameters) {
        this._services = parameters.services;
        this._services.observe('gridApi', gridApi => this._onGridApiAvailable(gridApi));
    }

    private _onGridApiAvailable(gridApi: GridApi<IRecord>): () => void {
        const stop = listenToGridApi(gridApi, {
            columnResized: this._onColumnResized,
            columnMoved: this._onColumnMoved,
            gridSizeChanged: this._onLayoutChanged,
            displayedColumnsChanged: this._onLayoutChanged,
        });
        this._applyLayout(gridApi);
        return stop;
    }

    private _onLayoutChanged = (event: { api: GridApi<IRecord> }): void => {
        this._applyLayout(event.api);
    };

    /** Columns flex by their widths while they fit, until the user resizes one. */
    private _applyLayout(gridApi: GridApi<IRecord>): void {
        const layout = this._getLayout(gridApi);
        if (!layout || layout.key === this._layoutKey) {
            return;
        }
        this._layoutKey = layout.key;
        gridApi.applyColumnState({ state: layout.state });
    }

    private _getLayout(gridApi: GridApi<IRecord>): { key: string; state: ColumnState[] } | undefined {
        //measured: AG Grid reports its first size before it hands over an api
        const gridWidth = this._services.find('gridRoot')?.clientWidth;
        if (!gridWidth) {
            return undefined;
        }
        const columns = gridApi.getAllDisplayedColumns();
        const widths = new Map(columns.map(column => [column, this._getBaseWidth(column)]));
        const totalWidth = columns.reduce((total, column) => total + widths.get(column)!, 0);
        const isFilling = this._fixedWidths.size === 0 && totalWidth <= gridWidth;
        return {
            key: `${isFilling}|${columns.map(column => `${column.getColId()}:${widths.get(column)}`).join(',')}`,
            state: columns.map(column => ({
                colId: column.getColId(),
                width: widths.get(column),
                flex: isFilling && this._isFlexible(column) ? widths.get(column) : null,
            })),
        };
    }

    //AG Grid flexes only what scrolls, and a fixed-size column stays as wide as it is set
    private _isFlexible(column: Column): boolean {
        const colDef = column.getColDef();
        return !column.getPinned() && colDef.resizable !== false && !colDef.suppressSizeToFit;
    }

    private _getBaseWidth(column: Column): number {
        const colDef = column.getColDef();
        //what the user fixed by dragging, else what the definition sets
        const width = this._fixedWidths.get(column.getColId()) ?? colDef.width ?? colDef.initialWidth ?? DEFAULT_COLUMN_WIDTH;
        return width + (getColumnContext(colDef).widthOffset ?? 0);
    }

    private _onColumnResized = (event: ColumnResizedEvent<IRecord>): void => {
        //`finished` marks the last event of a drag
        if (!event.finished || event.source !== 'uiColumnResized' || !event.column) {
            return;
        }
        for (const column of event.api.getAllDisplayedColumns()) {
            this._fixedWidths.set(column.getColId(), column.getActualWidth() - (getColumnContext(column.getColDef()).widthOffset ?? 0));
        }
        const resizedColumnName = event.column.getColId();
        const width = this._fixedWidths.get(resizedColumnName)!;
        this._writeColumns(column => column.name === resizedColumnName
            ? { ...column, visualSizeFactor: width }
            : column);
        //stops the flex, so a drag lands where it is let go
        this._layoutKey = undefined;
        this._applyLayout(event.api);
    };

    private _onColumnMoved = (event: ColumnMovedEvent<IRecord>): void => {
        if (!event.finished || event.source !== 'uiColumnMoved') {
            return;
        }
        const orderByColumnName = new Map(
            (event.api.getState().columnOrder?.orderedColIds ?? []).map((colId, order) => [colId, order]));
        this._writeColumns(column => orderByColumnName.has(column.name)
            ? { ...column, order: orderByColumnName.get(column.name)! }
            : column);
        //a grouped column carries its level with it
        if (this._provider.getColumnsMap()[event.column?.getColId()!]?.grouping?.isGrouped) {
            this._provider.refresh();
        }
    };

    private _writeColumns(update: (column: IColumn) => IColumn): void {
        this._provider.setColumns(this._provider.getColumns().map(update));
        this._services.get('columns').events.dispatchEvent('onColumnsChanged', this._provider.getColumns());
    }

    private get _provider(): IDataProvider {
        return this._services.get('provider');
    }
}
