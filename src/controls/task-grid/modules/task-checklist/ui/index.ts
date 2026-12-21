import type * as TaskChecklistUiNamespace from './namespace';

export * as TaskChecklistUi from './namespace';

/** What the task checklist module draws, with no runtime behind it. */
export type ITaskChecklistUi = typeof TaskChecklistUiNamespace;
