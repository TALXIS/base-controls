import type { ITaskDependency } from '@talxis/frontend'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'keys-fitout', predecessorTaskId: 'keys', successorTaskId: 'fitout', type: 'finishToStart' },
    { id: 'fitout-signs', predecessorTaskId: 'fitout', successorTaskId: 'signs', type: 'finishToStart' },
    { id: 'order-shelves', predecessorTaskId: 'order', successorTaskId: 'shelves', type: 'finishToStart' },
    { id: 'staff-opening', predecessorTaskId: 'staff', successorTaskId: 'opening', type: 'finishToStart' },
]
