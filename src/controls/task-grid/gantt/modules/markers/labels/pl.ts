import { translateLabels } from "@labels";
import { MARKERS_LABELS } from "./en";

export const MARKERS_LABELS_PL = translateLabels(MARKERS_LABELS, {
    'markers.today': 'Dzisiaj',
    'markers.projectStart': 'Początek projektu',
    'markers.projectEnd': 'Koniec projektu',
    'markers.loadMarkersFailed': 'Nie udało się załadować znaczników.',
});
