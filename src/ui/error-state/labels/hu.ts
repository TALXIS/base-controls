import { translateLabels } from "@labels";
import { ERROR_STATE_LABELS } from "./en";

export const ERROR_STATE_LABELS_HU = translateLabels(ERROR_STATE_LABELS, {
    'errorState.heading': 'Valami hiba történt',
    'errorState.details': 'Részletek',
    'errorState.tryAgain': 'Próbálja újra',
});
