import dayjs from 'dayjs'
import type { IMemoryMarker, IMemoryProject } from '@talxis/frontend'

//the project started last Monday and has four weeks
const monday = dayjs().startOf('week').add(1, 'day').subtract(1, 'week')

export const PROJECTS: IMemoryProject[] = [
    { id: 'app', name: 'App 2.0', startDate: monday.format('YYYY-MM-DD'), endDate: monday.add(4, 'week').format('YYYY-MM-DD') },
]

export const MARKERS: IMemoryMarker[] = [
    { id: 'demo', text: 'Demo day', date: monday.add(18, 'day').format('YYYY-MM-DD'), color: '#107c10' },
]
