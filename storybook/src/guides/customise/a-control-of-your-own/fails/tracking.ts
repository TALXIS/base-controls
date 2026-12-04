import dayjs from 'dayjs'

export interface IParcelEvent {
    text: string
    place: string
    time: Date
    isDone: boolean
}

const at = (daysAgo: number, hour: number, minute: number) => dayjs().startOf('day').subtract(daysAgo, 'day').hour(hour).minute(minute).toDate()

//stands in for a tracking service that is down
export const trackingService = {
    isOnline: false,
    fetchParcel: async (parcelId: string): Promise<IParcelEvent[]> => {
        await new Promise(resolve => setTimeout(resolve, 1200))
        if (!trackingService.isOnline) {
            throw new Error(`The tracking service did not answer for ${parcelId}.`)
        }
        return [
            { text: 'Picked up', place: 'Leipzig hub', time: at(1, 8, 12), isDone: true },
            { text: 'Cleared customs', place: 'Dresden', time: at(1, 16, 40), isDone: true },
            { text: 'Out for delivery', place: 'Prague 7', time: at(0, 7, 5), isDone: true },
            { text: 'Delivered', place: 'Front desk', time: at(0, 14, 0), isDone: false },
        ]
    },
}
