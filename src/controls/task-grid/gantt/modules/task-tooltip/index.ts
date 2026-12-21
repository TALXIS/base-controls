import type * as TaskTooltipNamespaceModule from './namespace';

export * from './createTaskTooltipModule';
export * from './labels';
/** The parts a task tooltip is composed of; the module draws them for the hovered or dragged bar. */
export type ITaskTooltipParts = Omit<typeof TaskTooltipNamespaceModule, 'Root'>;
/** Finds the bar under the pointer or being dragged and draws its tooltip, with the parts it is composed of. */
export type ITaskTooltipNamespace = typeof TaskTooltipNamespaceModule;
export type { ITaskTooltipUi } from './ui';
export { useTaskTooltip } from './adapters/surface/context';
export type { ITaskTooltipContext } from './adapters/surface/context';
export type { ITaskTooltip, ITaskTooltipComponents, ITaskTooltipParameters } from './TaskTooltip';
