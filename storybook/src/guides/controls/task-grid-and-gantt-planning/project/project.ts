import dayjs from 'dayjs'
import type { IMemoryProject } from '@talxis/base-controls'

//the project started last Monday and has four weeks
const monday = dayjs().startOf('week').add(1, 'day').subtract(1, 'week')

export const PROJECTS: IMemoryProject[] = [
    { id: 'relaunch', name: 'Website relaunch', startDate: monday.format('YYYY-MM-DD'), endDate: monday.add(4, 'week').format('YYYY-MM-DD') },
]
