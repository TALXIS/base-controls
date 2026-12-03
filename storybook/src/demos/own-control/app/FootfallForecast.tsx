import { Runtime, RuntimeHost, useRuntime } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { STORES } from './stores'

let calls = 0

//stands in for a forecast service that fails every second call
const fetchForecast = async (storeId: string) => {
    await new Promise(resolve => setTimeout(resolve, 900))
    calls++
    if (calls % 2 === 0) {
        throw new Error('The forecast service did not respond.')
    }
    return STORES.find(store => store.storeid === storeId)!.seats * 9
}

//one for each mount of the control
class ForecastRuntime extends Runtime {
    private _storeId: string
    private _visitors = 0

    constructor(storeId: string) {
        super()
        this._storeId = storeId
    }

    public getVisitors(): number {
        return this._visitors
    }

    //a throw here shows the error with Try again
    protected async onInit(): Promise<void> {
        this._visitors = await fetchForecast(this._storeId)
    }

    protected onDestroy(): void { }
}

//drawn once the forecast has loaded
const Forecast = () => <Text variant='large'>About {useRuntime<ForecastRuntime>().getVisitors()} visitors a day</Text>

export const FootfallForecast = (props: { storeId: string }) => <RuntimeHost createRuntime={() => new ForecastRuntime(props.storeId)}>
    <Forecast />
</RuntimeHost>
