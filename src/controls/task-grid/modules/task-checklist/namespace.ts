import { Cell } from './adapters/cell';
import { TaskChecklistUi } from './ui';

export const TaskChecklistNamespace = {
    /** A checklist cell with the task's progress as `done/total`. */
    Cell,
    /** The task checklist module's parts as plain UI, with no runtime behind them. */
    Ui: TaskChecklistUi,
};

/** What the task checklist module draws, as adapters and as plain UI. */
export type ITaskChecklistNamespace = typeof TaskChecklistNamespace;
