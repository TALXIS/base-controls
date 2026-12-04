import dayjs from 'dayjs'
import { IMemoryTaskStoreParameters, ITaskChanges, ITaskDependency, MemoryTable, MemoryTaskStore } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/client-libraries'

/** Tasks in memory, where a task that slips pushes the tasks waiting for it, as a server would. */
export class SchedulingTaskStore extends MemoryTaskStore {
    private _dependencies: MemoryTable<ITaskDependency>

    constructor(parameters: IMemoryTaskStoreParameters, dependencies: MemoryTable<ITaskDependency>) {
        super(parameters)
        this._dependencies = dependencies
    }

    public async synchronize(): Promise<ITaskChanges> {
        const { tasks } = this._parameters
        const moved = new Map<string, IRawRecord>()
        let isSettled = false
        while (!isSettled) {
            isSettled = true
            for (const { predecessorTaskId, successorTaskId } of this._dependencies.getRows(row => row.type === 'finishToStart')) {
                const predecessor = tasks.getRow(predecessorTaskId)
                const successor = tasks.getRow(successorTaskId)
                const successorStart = successor?.start ?? successor?.due
                if (!predecessor?.due || !successorStart) {
                    continue
                }
                const days = dayjs(predecessor.due).add(1, 'day').startOf('day').diff(dayjs(successorStart).startOf('day'), 'day')
                if (days > 0) {
                    const shift = (date: unknown) => date ? dayjs(date as string).add(days, 'day').format('YYYY-MM-DD') : date
                    tasks.update(successorTaskId, { start: shift(successor.start), due: shift(successor.due) })
                    moved.set(successorTaskId, tasks.getRow(successorTaskId)!)
                    isSettled = false
                }
            }
        }
        return { updatedRecords: [...moved.values()] }
    }
}
