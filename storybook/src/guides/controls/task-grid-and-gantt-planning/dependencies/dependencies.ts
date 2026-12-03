import type { ITaskDependency } from '@talxis/base-controls'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'goals-sitemap', predecessorTaskId: 'goals', successorTaskId: 'sitemap', type: 'finishToStart' },
    { id: 'sitemap-home', predecessorTaskId: 'sitemap', successorTaskId: 'home', type: 'finishToStart' },
    { id: 'home-products', predecessorTaskId: 'home', successorTaskId: 'products', type: 'finishToStart' },
    { id: 'products-pages', predecessorTaskId: 'products', successorTaskId: 'pages', type: 'finishToStart' },
    { id: 'pages-launch', predecessorTaskId: 'pages', successorTaskId: 'launch', type: 'finishToStart' },
]
