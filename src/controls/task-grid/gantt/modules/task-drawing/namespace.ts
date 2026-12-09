import { Layer } from './adapters/layer';
import { Gesture } from './adapters/gesture';
import { TaskDrawingUi } from './ui';

export const TaskDrawingNamespace = {
    /** Ctrl shows the date under the pointer and Ctrl+drag draws a task above that row. */
    Layer,
    /** Listens for the drags that draw a task or its dates, and draws the preview. */
    Gesture,
    /** The task drawing module's parts as plain UI, with no runtime behind them. */
    Ui: TaskDrawingUi,
};

/** What the task drawing module draws, as adapters and as plain UI. */
export type ITaskDrawingNamespace = typeof TaskDrawingNamespace;
