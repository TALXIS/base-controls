import type * as ErrorStateNamespace from './namespace';

export * as ErrorState from './namespace';
/** The pieces of the error state, attached to the error state itself. */
export type IErrorStateParts = Omit<typeof ErrorStateNamespace, 'Root'>;
/** An illustration above the error's message and its buttons, with its parts. */
export type IErrorStateNamespace = typeof ErrorStateNamespace;
export type { IErrorStateProps, IErrorStateComponents, IErrorStateTextRenderProps } from './error-state';
export type { IErrorStateActionRenderProps } from './actions';
export * from './labels';
