import { HOOK_PRIORITY } from "@core";
import { GridApi } from "ag-grid-community";
import { IRecord } from "@talxis/client-libraries";
import type { IGrid } from "../../../runtime/grid";
import type { IGridAgGridOptions } from "../../../runtime/grid";
import { listenToGridApi } from "../../../runtime/grid/listenToGridApi";

export interface IEmptyStateParameters {
    grid: IGrid;
}

/** Shows AG Grid's no-rows overlay while the provider has loaded no rows. */
export class EmptyState {
    private _grid: IGrid;
    private _isShown = false;

    constructor(parameters: IEmptyStateParameters) {
        this._grid = parameters.grid;
        const grid = this._grid;
        //AG Grid's own overlays would answer to its state, not the provider's
        grid.hooks.agGridInitialOptions.add(result => result.options.suppressOverlays = ['loading', 'noRows', 'noMatchingRows'], HOOK_PRIORITY.core);
        grid.hooks.agGridOptions.add(this._onAgGridOptions, HOOK_PRIORITY.core);
        this._grid.services.observe('gridApi', gridApi => this._onGridApiAvailable(gridApi));
    }

    private _onGridApiAvailable(gridApi: GridApi<IRecord>): () => void {
        const stopGridApi = listenToGridApi(gridApi, { modelUpdated: this._refresh });
        const stopProvider = this._grid.provider.addEventListener('onLoading', this._refresh);
        return () => {
            stopGridApi();
            stopProvider();
        };
    }

    private _onAgGridOptions = (result: IGridAgGridOptions): void => {
        result.options.activeOverlay = this._isShown ? 'agNoRowsOverlay' : undefined;
    };

    private _refresh = (): void => {
        //the grid's row count includes server side transactions
        const isShown = !this._grid.provider.isLoading() && this._grid.services.get('gridApi').getDisplayedRowCount() === 0;
        if (isShown !== this._isShown) {
            this._isShown = isShown;
            this._grid.refreshAgGridOptions();
        }
    };
}
