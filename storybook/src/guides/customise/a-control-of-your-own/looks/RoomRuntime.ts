import { Runtime } from '@talxis/base-controls'
import { calendarService, ISlot } from './calendar'

export class RoomRuntime extends Runtime {
    private _slots: ISlot[] = []
    private _booked?: ISlot

    public getSlots(): ISlot[] {
        return this._slots
    }

    public getBooked(): ISlot | undefined {
        return this._booked
    }

    public async book(slot: ISlot): Promise<void> {
        await this.execute(async () => {
            await calendarService.book(slot.start)
            this._booked = slot
        }, { loading: { message: 'Booking the room…' }, error: { title: 'The room was not booked.', rethrow: false } })
    }

    protected async onInit(): Promise<void> {
        this._slots = await calendarService.fetchSlots()
    }

    protected onDestroy(): void { }
}
