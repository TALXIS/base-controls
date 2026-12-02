import { ErrorStateRoot } from './ErrorState';
import { ErrorStateIllustration } from './illustration';

/** The pieces of the error state, attached to the error state itself. */
export interface IErrorStateParts {
    /** The drawing above the heading. */
    Illustration: typeof ErrorStateIllustration;
}

/** An illustration above the error's message and its buttons, sized to the box it fills. */
export const ErrorState: typeof ErrorStateRoot & IErrorStateParts = Object.assign(ErrorStateRoot, {
    Illustration: ErrorStateIllustration,
});
