export interface IParcelEvent {
    text: string
    place: string
    time: string
    isDone: boolean
}

//stands in for a tracking service that is down
export const trackingService = {
    isOnline: false,
    fetchParcel: async (parcelId: string): Promise<IParcelEvent[]> => {
        await new Promise(resolve => setTimeout(resolve, 1200))
        if (!trackingService.isOnline) {
            throw new Error(`The tracking service did not answer for ${parcelId}.`)
        }
        return [
            { text: 'Picked up', place: 'Leipzig hub', time: 'Mon 08:12', isDone: true },
            { text: 'Cleared customs', place: 'Dresden', time: 'Mon 16:40', isDone: true },
            { text: 'Out for delivery', place: 'Prague 7', time: 'Tue 07:05', isDone: true },
            { text: 'Delivered', place: 'Front desk', time: 'Expected by 14:00', isDone: false },
        ]
    },
}
