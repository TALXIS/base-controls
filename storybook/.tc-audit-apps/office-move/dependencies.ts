import type { ITaskDependency } from '@talxis/base-controls'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'desks-network', predecessorTaskId: 'desks', successorTaskId: 'network', type: 'finishToStart' },
    { id: 'network-movein', predecessorTaskId: 'network', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'movers-movein', predecessorTaskId: 'movers', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'invites-catering', predecessorTaskId: 'invites', successorTaskId: 'catering', type: 'finishToStart' },
    { id: 'catering-opening', predecessorTaskId: 'catering', successorTaskId: 'opening', type: 'finishToStart' },
    { id: 'opening-thanks', predecessorTaskId: 'opening', successorTaskId: 'thanks', type: 'finishToStart' },
]
