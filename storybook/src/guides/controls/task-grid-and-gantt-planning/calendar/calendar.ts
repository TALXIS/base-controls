import dayjs from 'dayjs'
import type { IMemoryNonWorkingDay } from '@talxis/frontend'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')

export const DAYS_OFF: IMemoryNonWorkingDay[] = [
    { id: 'holiday', date: day(10), description: 'Fitters on holiday' },
]

export const FIT_OUT_DAYS = { start: dayjs(day(7)).toDate(), end: dayjs(day(15)).toDate() }
