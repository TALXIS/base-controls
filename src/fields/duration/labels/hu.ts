import { translateLabels } from "@labels";
import { DURATION_LABELS } from "./en";

export const DURATION_LABELS_HU = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'p, perc, percet, percig, percre, percben, perce',
    'duration.hourWords': 'ó, óra, órát, óráig, órára, órában, órája',
    'duration.dayWords': 'nap, napot, napig, napra, napban, napja',
});
