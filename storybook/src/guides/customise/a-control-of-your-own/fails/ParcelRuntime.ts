import { Runtime } from '@talxis/base-controls'
import { IParcelEvent, trackingService } from './tracking'

export class ParcelRuntime extends Runtime {
    private _parcelId: string
    private _events: IParcelEvent[] = []

    constructor(parcelId: string) {
        super()
        this._parcelId = parcelId
    }

    public getEvents(): IParcelEvent[] {
        return this._events
    }

    //a throw here shows the error with Try again
    protected async onInit(): Promise<void> {
        this._events = await trackingService.fetchParcel(this._parcelId)
    }

    protected onDestroy(): void { }
}
