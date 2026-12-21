import type * as ErrorMessageBarNamespace from './namespace';

export * as ErrorMessageBar from './namespace';
/** The pieces the error message bar's slots draw, attached to the bar itself. */
export type IErrorMessageBarParts = Omit<typeof ErrorMessageBarNamespace, 'Root'>;
/** An error on one line with optional details and retry commands, with its parts. */
export type IErrorMessageBarNamespace = typeof ErrorMessageBarNamespace;
export type { IErrorMessageBarProps } from './ErrorMessageBar';
export type { IErrorMessageBarComponents, IErrorMessageBarRenderProps } from './components';
export * from './labels';
