import { SelectionBoxLayer } from './adapters/selection-box-layer';

export const TaskSelectionNamespace = {
    /** Shift+drag selects the bars under a band that `Selecto` draws. */
    SelectionBoxLayer,
};

/** What the task selection module draws. */
export type ITaskSelectionNamespace = typeof TaskSelectionNamespace;
