import { translateLabels } from "@labels";
import { ERROR_STATE_LABELS } from "./en";

export const ERROR_STATE_LABELS_SV = translateLabels(ERROR_STATE_LABELS, {
    'errorState.heading': 'Något gick fel',
    'errorState.details': 'Information',
    'errorState.tryAgain': 'Försök igen',
});
