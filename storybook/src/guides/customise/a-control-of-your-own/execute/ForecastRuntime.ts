import { Runtime } from '@talxis/base-controls'
import { forecastService, IForecast } from './forecast'

export class ForecastRuntime extends Runtime {
    private _forecast?: IForecast

    public getForecast(): IForecast {
        return this._forecast!
    }

    public async send(manager: string): Promise<void> {
        //covers the control while it runs, and shows what it threw in an error dialog
        const confirmation = await this.execute(() => forecastService.sendToManager(manager, this.getForecast()), {
            loading: { message: 'Sending...' },
            error: { title: 'The forecast was not sent.', rethrow: false },
        })
        if (confirmation) {
            this.notifications.add({ id: 'sent', text: confirmation, level: 'SUCCESS', onDismiss: () => this.notifications.remove('sent') })
        }
    }

    protected async onInit(): Promise<void> {
        this._forecast = await forecastService.fetchForecast()
    }

    protected onDestroy(): void { }
}
