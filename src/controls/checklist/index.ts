import type * as ChecklistNamespace from './namespace';

export * as Checklist from './namespace';
/** The parts of the checklist, attached to the checklist itself. */
export type IChecklistParts = Omit<typeof ChecklistNamespace, 'Root'>;
/** A grid over the provider's records as a checklist, with its parts. */
export type IChecklistNamespace = typeof ChecklistNamespace;
export type { IChecklistProps, IChecklistGridModule } from './Checklist';
export * from './labels';
export type { IChecklistFieldMapping, IChecklist } from './modules/checklist/Checklist';
export type { IChecklistUi } from './ui';
export * from './sortChecklistProvider';
