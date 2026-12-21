import type { ITaskDependency } from '@talxis/base-controls'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'lease-movers', predecessorTaskId: 'lease', successorTaskId: 'movers', type: 'finishToStart' },
    { id: 'movers-desks', predecessorTaskId: 'movers', successorTaskId: 'desks', type: 'finishToStart' },
    { id: 'desks-furniture', predecessorTaskId: 'desks', successorTaskId: 'furniture', type: 'finishToStart' },
    { id: 'archive-furniture', predecessorTaskId: 'archive', successorTaskId: 'furniture', type: 'finishToStart' },
    { id: 'furniture-network', predecessorTaskId: 'furniture', successorTaskId: 'network', type: 'finishToStart' },
    { id: 'network-firstday', predecessorTaskId: 'network', successorTaskId: 'firstday', type: 'finishToStart' },
]
