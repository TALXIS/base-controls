import type { ITaskDependency } from '@talxis/base-controls'

//finish to start: the successor starts once the predecessor ends
export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'desks-network', predecessorTaskId: 'desks', successorTaskId: 'network', type: 'finishToStart' },
    { id: 'network-movein', predecessorTaskId: 'network', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'movers-movein', predecessorTaskId: 'movers', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'invites-catering', predecessorTaskId: 'invites', successorTaskId: 'catering', type: 'finishToStart' },
]
