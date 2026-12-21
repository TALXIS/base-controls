import { IOpenTasksResult, MemoryTaskStore } from '@talxis/base-controls'

//opens a task's checklist in place of the memory store's alert
export class ChecklistTaskStore extends MemoryTaskStore {
    private _openChecklist: (taskId: string) => Promise<void>

    constructor(parameters: ConstructorParameters<typeof MemoryTaskStore>[0], openChecklist: (taskId: string) => Promise<void>) {
        super(parameters)
        this._openChecklist = openChecklist
    }

    //a result tells the grid the editor closed, so it reloads the task's checklist progress
    public async openTasks(taskIds: string[]): Promise<IOpenTasksResult> {
        await this._openChecklist(taskIds[0])
        return { success: true }
    }
}
