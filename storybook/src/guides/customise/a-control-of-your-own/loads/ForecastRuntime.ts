import { Runtime } from '@talxis/base-controls'
import { fetchForecast, IForecastDay } from './forecast'

/** One for each time the control mounts: it loads the forecast before anything is drawn. */
export class ForecastRuntime extends Runtime {
    private _storeKey: string
    private _days: IForecastDay[] = []

    constructor(storeKey: string) {
        super()
        this._storeKey = storeKey
    }

    public getDays(): IForecastDay[] {
        return this._days
    }

    public getBusiestDay(): IForecastDay {
        return this._days.reduce((busiest, day) => day.visitors > busiest.visitors ? day : busiest)
    }

    protected async onInit(): Promise<void> {
        this._days = await fetchForecast(this._storeKey)
    }

    protected onDestroy(): void { }
}
