import type { IGrid } from "../grid";

export interface IProviderLoadingParameters {
    grid: IGrid;
}

/** Shows the grid's loading while its provider loads. */
export class ProviderLoading {
    private _grid: IGrid;
    private _hideLoading?: () => void;
    private _stopProvider: () => void;

    constructor(parameters: IProviderLoadingParameters) {
        this._grid = parameters.grid;
        this._stopProvider = this._grid.provider.addEventListener('onLoading', this._onLoading);
        this._onLoading();
    }

    public destroy(): void {
        this._stopProvider();
        this._hide();
    }

    private _onLoading = (): void => {
        const provider = this._grid.provider;
        if (!provider.isLoading()) {
            this._hide();
        }
        else if (!this._hideLoading) {
            this._hideLoading = this._grid.loading.show(provider.getLoadingMessage() || undefined);
        }
    };

    private _hide(): void {
        this._hideLoading?.();
        this._hideLoading = undefined;
    }
}
