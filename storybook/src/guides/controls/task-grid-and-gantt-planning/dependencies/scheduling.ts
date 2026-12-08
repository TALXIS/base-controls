import dayjs from 'dayjs'
import { IMemoryTaskStoreParameters, ITaskChanges, ITaskDependency, MemoryTable, MemoryTaskStore } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'

const parentOf = (task: IRawRecord): string | undefined => task.parentid?.[0]?.id.guid
const toDay = (date: unknown) => date ? dayjs(date as string).format('YYYY-MM-DD') : undefined

/** Tasks in memory that a server reschedules: waiting tasks are pushed and parents span their subtasks. */
export class SchedulingTaskStore extends MemoryTaskStore {
    private _dependencies: MemoryTable<ITaskDependency>

    constructor(parameters: IMemoryTaskStoreParameters, dependencies: MemoryTable<ITaskDependency>) {
        super(parameters)
        this._dependencies = dependencies
    }

    public async synchronize(): Promise<ITaskChanges> {
        const changed = new Set([...this._pushWaitingTasks(), ...this._rollUpParents()])
        return { updatedRecords: [...changed].map(taskId => this._parameters.tasks.getRow(taskId)!) }
    }

    private _pushWaitingTasks(): string[] {
        const { tasks } = this._parameters
        const moved: string[] = []
        let isSettled = false
        while (!isSettled) {
            isSettled = true
            for (const { predecessorTaskId, successorTaskId } of this._dependencies.getRows(row => row.type === 'finishToStart')) {
                const predecessor = tasks.getRow(predecessorTaskId)
                const successor = tasks.getRow(successorTaskId)
                const successorStart = successor?.start ?? successor?.due
                if (!predecessor?.due || !successor || !successorStart) {
                    continue
                }
                const days = dayjs(predecessor.due).add(1, 'day').startOf('day').diff(dayjs(successorStart).startOf('day'), 'day')
                if (days > 0) {
                    const shift = (date: unknown) => date ? dayjs(date as string).add(days, 'day').format('YYYY-MM-DD') : date
                    tasks.update(successorTaskId, { start: shift(successor.start), due: shift(successor.due) })
                    moved.push(successorTaskId)
                    isSettled = false
                }
            }
        }
        return moved
    }

    private _rollUpParents(): string[] {
        const { tasks } = this._parameters
        const rows = tasks.getRows()
        const changed: string[] = []
        for (const parent of rows.filter(row => rows.some(child => parentOf(child) === row.taskid))) {
            const children = rows.filter(child => parentOf(child) === parent.taskid)
            const starts = children.map(child => toDay(child.start ?? child.due)).filter(Boolean).sort()
            const dues = children.map(child => toDay(child.due)).filter(Boolean).sort()
            const done = Math.round(children.reduce((sum, child) => sum + Number(child.done ?? 0), 0) / children.length)
            const rollUp = { start: starts[0] ?? parent.start, due: dues[dues.length - 1] ?? parent.due, done }
            if (rollUp.start !== toDay(parent.start) || rollUp.due !== toDay(parent.due) || rollUp.done !== Number(parent.done)) {
                tasks.update(parent.taskid, rollUp)
                changed.push(parent.taskid)
            }
        }
        return changed
    }
}
