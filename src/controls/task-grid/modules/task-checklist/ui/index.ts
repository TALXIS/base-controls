import { Progress } from './progress';

export const TaskChecklistUi = {
    /** How far a checklist has got, with the `Icon` and `Text` its slots draw. */
    Progress,
};

/** What the task checklist module draws, with no runtime behind it. */
export type ITaskChecklistUi = typeof TaskChecklistUi;
