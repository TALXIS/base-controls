import dayjs from 'dayjs'
import type { ITaskDependency } from '@talxis/base-controls'
import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls/gantt'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'goals-sitemap', predecessorTaskId: 'goals', successorTaskId: 'sitemap', type: 'finishToStart' },
    { id: 'sitemap-home', predecessorTaskId: 'sitemap', successorTaskId: 'home', type: 'finishToStart' },
    { id: 'home-products', predecessorTaskId: 'home', successorTaskId: 'products', type: 'finishToStart' },
    { id: 'products-pages', predecessorTaskId: 'products', successorTaskId: 'pages', type: 'finishToStart' },
    { id: 'pages-launch', predecessorTaskId: 'pages', successorTaskId: 'launch', type: 'finishToStart' },
    { id: 'content-launch', predecessorTaskId: 'content', successorTaskId: 'launch', type: 'finishToStart' },
]

export const MARKERS: IMemoryMarker[] = [
    { id: 'freeze', text: 'Content freeze', date: day(28), color: '#8764b8' },
]

export const DAYS_OFF: IMemoryNonWorkingDay[] = [
    { id: 'awayday', date: day(16), description: 'Company away day' },
]
