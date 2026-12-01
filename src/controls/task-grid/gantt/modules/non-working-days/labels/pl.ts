import { translateLabels } from "@labels";
import { NON_WORKING_DAYS_LABELS } from "./en";

export const NON_WORKING_DAYS_LABELS_PL = translateLabels(NON_WORKING_DAYS_LABELS, {
    'nonWorkingDays.hideNonWorkingDays': 'Ukryj dni wolne od pracy',
    'nonWorkingDays.weekend': 'Weekend',
    'nonWorkingDays.loadNonWorkingDaysFailed': 'Nie udało się załadować dni wolnych od pracy.',
});
