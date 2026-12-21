import { translateLabels } from "@labels";
import { MARKERS_LABELS } from "./en";

export const MARKERS_LABELS_HU = translateLabels(MARKERS_LABELS, {
    'markers.today': 'Ma',
    'markers.projectStart': 'Projekt kezdete',
    'markers.projectEnd': 'Projekt vége',
    'markers.loadMarkersFailed': 'A jelölők nem tölthetők be.',
});
