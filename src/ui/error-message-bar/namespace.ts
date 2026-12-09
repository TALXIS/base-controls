import { ErrorMessageBarRoot } from './ErrorMessageBar';
import { MessageBar } from './bar';
import { BarTitle } from './title';
import { BarCommands } from './commands';

/** An error on one line with optional details and retry commands. */
export const ErrorMessageBar = Object.assign(ErrorMessageBarRoot, {
    /** The Fluent message bar. */
    Bar: MessageBar,
    /** The title, shown whole on hover. */
    Title: BarTitle,
    /** The details and retry commands. */
    Commands: BarCommands,
});

/** The pieces the error message bar's slots draw, attached to the bar itself. */
export type IErrorMessageBarParts = Omit<typeof ErrorMessageBar, keyof typeof ErrorMessageBarRoot>;

/** An error on one line with optional details and retry commands, with its parts. */
export type IErrorMessageBarNamespace = typeof ErrorMessageBar;
