import { translateLabels } from "@labels";
import { DATE_TIME_LABELS } from "./en";

export const DATE_TIME_LABELS_SV = translateLabels(DATE_TIME_LABELS, {
    'dateTime.time': 'Tid',
    'dateTime.goToToday': 'Gå till idag',
    'dateTime.invalidTimeInput': 'Ogiltigt tidsformat.',
});
