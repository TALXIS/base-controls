import { Preview } from './preview';

export const TaskDrawingUi = {
    /** What drawing a task shows: the row, the span drawn so far, and its dates, with the pieces its slots draw. */
    Preview,
};

/** What the task drawing module draws, with no runtime behind it. */
export type ITaskDrawingUi = typeof TaskDrawingUi;
