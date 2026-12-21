import { translateLabels } from "@labels";
import { ERROR_STATE_LABELS } from "./en";

export const ERROR_STATE_LABELS_CS = translateLabels(ERROR_STATE_LABELS, {
    'errorState.heading': 'Něco se pokazilo',
    'errorState.details': 'Podrobnosti',
    'errorState.tryAgain': 'Zkusit znovu',
});
