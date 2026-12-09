import { ErrorStateRoot } from './error-state';
import { ErrorActions } from './actions';
import { StateIllustration } from './illustration';
import { StateHeading } from './heading';
import { StateMessage } from './message';

/** An illustration above the error's message and its buttons, sized to the box it fills. */
export const ErrorState = Object.assign(ErrorStateRoot, {
    /** The drawing above the heading, with the `Icon` its slot draws. */
    Illustration: StateIllustration,
    /** The heading above the message. */
    Heading: StateHeading,
    /** What went wrong. */
    Message: StateMessage,
    /** The retry and details buttons, with the `Action` their slot draws. */
    Actions: ErrorActions,
});

/** The pieces of the error state, attached to the error state itself. */
export type IErrorStateParts = Omit<typeof ErrorState, keyof typeof ErrorStateRoot>;

/** An illustration above the error's message and its buttons, with its parts. */
export type IErrorStateNamespace = typeof ErrorState;
