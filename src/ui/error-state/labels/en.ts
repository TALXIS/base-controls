import { defineLabels } from "@labels";

/** The texts of the error state. */
export const ERROR_STATE_LABELS = defineLabels({
    /** The heading above the error's message. */
    'errorState.heading': 'Something went wrong',
    /** The button that opens the PCF error dialog. */
    'errorState.details': 'Details',
    /** The button that calls `onRetry`. */
    'errorState.tryAgain': 'Try again',
});
