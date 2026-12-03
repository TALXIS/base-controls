import { Runtime } from '@talxis/base-controls'
import { fetchForecast, IForecast } from './forecast'

/** One for each time the control is drawn: it loads the forecast before anything is shown. */
export class ForecastRuntime extends Runtime {
    private _storeId: string
    private _forecast?: IForecast

    constructor(storeId: string) {
        super()
        this._storeId = storeId
    }

    public getForecast(): IForecast {
        return this._forecast!
    }

    protected async onInit(): Promise<void> {
        this._forecast = await fetchForecast(this._storeId)
    }

    protected onDestroy(): void { }
}
