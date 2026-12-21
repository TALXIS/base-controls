import { translateLabels } from "@labels";
import { NON_WORKING_DAYS_LABELS } from "./en";

export const NON_WORKING_DAYS_LABELS_SV = translateLabels(NON_WORKING_DAYS_LABELS, {
    'nonWorkingDays.hideNonWorkingDays': 'Dölj arbetsfria dagar',
    'nonWorkingDays.weekend': 'Helg',
    'nonWorkingDays.loadNonWorkingDaysFailed': 'De arbetsfria dagarna kunde inte läsas in.',
});
