import { Runtime } from '@talxis/base-controls'
import { calendarService, ISlot } from './calendar'

export class RoomRuntime extends Runtime {
    private _slots: ISlot[] = []
    private _booked?: string

    public getSlots(): ISlot[] {
        return this._slots
    }

    public getBooked(): string | undefined {
        return this._booked
    }

    public async book(time: string): Promise<void> {
        await this.execute(async () => {
            await calendarService.book(time)
            this._booked = time
        }, { loading: { message: `Booking ${time}…` }, error: { title: `${time} was not booked.`, rethrow: false } })
    }

    protected async onInit(): Promise<void> {
        this._slots = await calendarService.fetchSlots()
    }

    protected onDestroy(): void { }
}
