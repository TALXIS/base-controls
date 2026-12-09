import { GridApi, IsServerSideGroupOpenByDefaultParams } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import type { IGrid } from "../../../runtime/grid";
import { IGridRowModel, IGridRowModelGroupingParameters, IGridRowModelType } from "../../../runtime/row-model";
import { ServerSideDatasource } from "./ServerSideDatasource";
import { ServerSideRowModelGrouping } from "./ServerSideRowModelGrouping";
import { IGridAgGridOptions } from "../../../runtime/grid";
import { GRID_MODULE_PRIORITY } from "../../priorities";

export interface IServerSideRowModelParameters {
    grid: IGrid;
}

/** Rows read a level at a time, through a datasource. */
export class ServerSideRowModel implements IGridRowModel {
    private _grid: IGrid;
    private _datasource: ServerSideDatasource;
    private _grouping?: ServerSideRowModelGrouping;
    public readonly type: IGridRowModelType = 'serverSide';

    constructor(parameters: IServerSideRowModelParameters) {
        this._grid = parameters.grid;
        this._datasource = new ServerSideDatasource(this._grid.provider);
        this._grid.hooks.agGridOptions.add(this._onAgGridOptions, GRID_MODULE_PRIORITY.rowModel);
    }

    //AG Grid keeps what is open across the purge, by row id
    public refresh(): void {
        this._grid.services.get('gridApi').refreshServerSide({ purge: true });
    }

    public createGrouping(parameters: IGridRowModelGroupingParameters): ServerSideRowModelGrouping {
        this._grouping = new ServerSideRowModelGrouping(parameters);
        return this._grouping;
    }

    /** Read off the server-side selection state. */
    public getSelectedRecordIds(gridApi: GridApi<IRecord>): string[] {
        const toggledNodes: unknown = gridApi.getServerSideSelectionState()?.toggledNodes;
        if (!Array.isArray(toggledNodes)) {
            return [];
        }
        return toggledNodes.filter((node): node is string => typeof node === 'string');
    }

    public setSelectedRecordIds(gridApi: GridApi<IRecord>, recordIds: string[]): void {
        gridApi.setServerSideSelectionState({
            selectAll: false,
            toggledNodes: recordIds,
        });
    }

    private _onAgGridOptions = (result: IGridAgGridOptions): void => {
        result.options.serverSideDatasource = this._datasource;
        result.options.isServerSideGroupOpenByDefault = this._isGroupOpenByDefault;
        this._grouping?.applyAgGridOptions();
    };

    private _isGroupOpenByDefault = (params: IsServerSideGroupOpenByDefaultParams): boolean => this._grouping?.isGroupOpenByDefault(params.rowNode) ?? false;
}
