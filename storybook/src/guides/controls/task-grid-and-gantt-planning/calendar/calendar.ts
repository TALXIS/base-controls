import dayjs from 'dayjs'
import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls/gantt'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')

export const MARKERS: IMemoryMarker[] = [
    { id: 'freeze', text: 'Content freeze', date: day(28), color: '#8764b8' },
    { id: 'signoff', text: 'Design sign-off', date: day(19), color: '#107c10' },
]

export const DAYS_OFF: IMemoryNonWorkingDay[] = [
    { id: 'awayday', date: day(16), description: 'Company away day' },
    { id: 'christmas', date: '2025-12-24', endDate: '2025-12-26', description: 'Christmas', recurrence: 'FREQ=YEARLY' },
]
