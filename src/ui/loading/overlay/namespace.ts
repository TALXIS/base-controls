import { LoadingOverlayRoot } from './LoadingOverlay';
import { OverlaySpinner } from './spinner';
import { OverlayText } from './text';

/** While `isLoading`, a spinner covering the nearest positioned element; place it inside a `position: relative` host. */
export const LoadingOverlay = Object.assign(LoadingOverlayRoot, {
    /** The large spinner. */
    Spinner: OverlaySpinner,
    /** What is being waited on, under the spinner. */
    Text: OverlayText,
});

/** The pieces the loading overlay's slots draw, attached to the overlay itself. */
export type ILoadingOverlayParts = Omit<typeof LoadingOverlay, keyof typeof LoadingOverlayRoot>;

/** While `isLoading`, a spinner covering the nearest positioned element, with its parts. */
export type ILoadingOverlayNamespace = typeof LoadingOverlay;
