import { Runtime } from '@talxis/base-controls'
import { forecastService, IForecast } from './forecast'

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

    //a throw here shows the error with Try again
    protected async onInit(): Promise<void> {
        this._forecast = await forecastService.fetchForecast(this._storeId)
    }

    protected onDestroy(): void { }
}
