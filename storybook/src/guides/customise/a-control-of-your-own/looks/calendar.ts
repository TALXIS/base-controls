export interface ISlot {
    time: string
    isFree: boolean
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

//stands in for a room calendar that is down, and that loses a race for 14:00
export const calendarService = {
    isOnline: false,
    fetchSlots: async (): Promise<ISlot[]> => {
        await wait(1500)
        if (!calendarService.isOnline) {
            throw new Error('The room calendar did not answer.')
        }
        return [
            { time: '09:00', isFree: false },
            { time: '11:00', isFree: true },
            { time: '14:00', isFree: true },
            { time: '16:00', isFree: true },
        ]
    },
    book: async (time: string): Promise<void> => {
        await wait(1200)
        if (time === '14:00') {
            throw new Error('Someone booked 14:00 a moment ago.')
        }
    },
}
