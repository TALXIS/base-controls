import dayjs from 'dayjs'

export interface ISlot {
    start: Date
    isFree: boolean
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

const today = (hour: number) => dayjs().startOf('day').hour(hour).toDate()

//stands in for a room calendar that is down, and that loses a race for the 14:00 slot
export const calendarService = {
    isOnline: false,
    fetchSlots: async (): Promise<ISlot[]> => {
        await wait(1500)
        if (!calendarService.isOnline) {
            throw new Error('The room calendar did not answer.')
        }
        return [9, 11, 14, 16].map(hour => ({ start: today(hour), isFree: hour !== 9 }))
    },
    book: async (start: Date): Promise<void> => {
        await wait(1200)
        if (start.getHours() === 14) {
            throw new Error('Someone else booked it a moment ago.')
        }
    },
}
