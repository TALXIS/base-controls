import dayjs from 'dayjs'
import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls/gantt'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')

export const MARKERS: IMemoryMarker[] = [
    { id: 'worktops', text: 'Worktops arrive', date: day(14), color: '#107c10' },
    { id: 'inspection', text: 'Gas inspection', date: day(19), color: '#8764b8' },
]

export const DAYS_OFF: IMemoryNonWorkingDay[] = [
    { id: 'holiday', date: day(10), description: 'Fitters on holiday' },
    { id: 'christmas', date: '2025-12-24', endDate: '2025-12-26', description: 'Christmas', recurrence: 'FREQ=YEARLY' },
]

export const FIT_OUT_DAYS = { start: dayjs(day(7)).toDate(), end: dayjs(day(15)).toDate() }
