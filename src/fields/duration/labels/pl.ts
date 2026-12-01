import { translateLabels } from "@labels";
import { DURATION_LABELS } from "./en";

export const DURATION_LABELS_PL = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'min, minuta, minuty, minut, minutę, minucie, minutach, minutami',
    'duration.hourWords': 'godz, godzina, godziny, godzin, godzinę, godzinie, godzinach, godzinami',
    'duration.dayWords': 'dzień, dnia, dni, dniu, dniach, dniami',
});
