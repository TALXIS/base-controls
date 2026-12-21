import type * as RibbonNamespace from './namespace';

export * as Ribbon from './namespace';
/** The parts of the ribbon, attached to the ribbon itself. */
export type IRibbonParts = Omit<typeof RibbonNamespace, 'Root'>;
/** A command bar of the commands `onLoad` returns, with its parts. */
export type IRibbonNamespace = typeof RibbonNamespace;
export type { IRibbonProps, IRibbonComponents } from './Ribbon';
export * from './runtime/RibbonRuntime';
export * from './interfaces';
export type { IRibbonUi } from './ui';
