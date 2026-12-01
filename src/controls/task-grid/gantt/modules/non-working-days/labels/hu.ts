import { translateLabels } from "@labels";
import { NON_WORKING_DAYS_LABELS } from "./en";

export const NON_WORKING_DAYS_LABELS_HU = translateLabels(NON_WORKING_DAYS_LABELS, {
    'nonWorkingDays.hideNonWorkingDays': 'Munkaszüneti napok elrejtése',
    'nonWorkingDays.weekend': 'Hétvége',
    'nonWorkingDays.loadNonWorkingDaysFailed': 'A munkaszüneti napok nem tölthetők be.',
});
