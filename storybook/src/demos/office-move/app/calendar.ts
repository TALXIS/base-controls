import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls/gantt'

//the office is closed over Easter
export const HOLIDAYS: IMemoryNonWorkingDay[] = [
    { id: 'goodfriday', date: '2026-04-03', description: 'Good Friday' },
    { id: 'eastermonday', date: '2026-04-06', description: 'Easter Monday' },
]

export const MILESTONES: IMemoryMarker[] = [
    { id: 'moveinday', text: 'Move-in day', date: '2026-03-23' },
    { id: 'openingparty', text: 'Opening party', date: '2026-04-10' },
]
