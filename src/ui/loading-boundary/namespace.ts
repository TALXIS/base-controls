import { LoadingBoundaryRoot } from './LoadingBoundary';
import { BoundarySpinner } from './spinner';
import { BoundaryText } from './text';

/** A spinner with a text beside it while `isLoading`, otherwise the children. */
export const LoadingBoundary = Object.assign(LoadingBoundaryRoot, {
    /** The small spinner. */
    Spinner: BoundarySpinner,
    /** The text beside the spinner. */
    Text: BoundaryText,
});

/** The pieces the loading boundary's slots draw, attached to the boundary itself. */
export type ILoadingBoundaryParts = Omit<typeof LoadingBoundary, keyof typeof LoadingBoundaryRoot>;

/** A spinner with a text beside it while `isLoading`, otherwise the children, with its parts. */
export type ILoadingBoundaryNamespace = typeof LoadingBoundary;
