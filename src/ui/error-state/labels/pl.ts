import { translateLabels } from "@labels";
import { ERROR_STATE_LABELS } from "./en";

export const ERROR_STATE_LABELS_PL = translateLabels(ERROR_STATE_LABELS, {
    'errorState.heading': 'Coś poszło nie tak',
    'errorState.details': 'Szczegóły',
    'errorState.tryAgain': 'Spróbuj ponownie',
});
