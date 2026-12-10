import type * as LoadingOverlayNamespace from './namespace';

export * as LoadingOverlay from './namespace';
/** The pieces the loading overlay's slots draw, attached to the overlay itself. */
export type ILoadingOverlayParts = Omit<typeof LoadingOverlayNamespace, 'Root'>;
/** While `isLoading`, a spinner covering the nearest positioned element, with its parts. */
export type ILoadingOverlayNamespace = typeof LoadingOverlayNamespace;
export type { ILoadingOverlayProps } from './LoadingOverlay';
export type { ILoadingOverlayComponents } from './components';
