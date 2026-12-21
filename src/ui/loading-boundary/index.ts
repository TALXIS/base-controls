import type * as LoadingBoundaryNamespace from './namespace';

export * as LoadingBoundary from './namespace';
/** The pieces the loading boundary's slots draw, attached to the boundary itself. */
export type ILoadingBoundaryParts = Omit<typeof LoadingBoundaryNamespace, 'Root'>;
/** A spinner with a text beside it while `isLoading`, otherwise the children, with its parts. */
export type ILoadingBoundaryNamespace = typeof LoadingBoundaryNamespace;
export type { ILoadingBoundaryProps } from './LoadingBoundary';
export type { ILoadingBoundaryComponents } from './components';
export * from './labels';
