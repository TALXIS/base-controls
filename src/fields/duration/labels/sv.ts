import { translateLabels } from "@labels";
import { DURATION_LABELS } from "./en";

export const DURATION_LABELS_SV = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'min, minut, minuter, minuten, minuterna',
    'duration.hourWords': 'tim, timme, timmar, timmen, timmarna',
    'duration.dayWords': 'dag, dagar, dagen, dagarna',
});
