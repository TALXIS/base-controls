import { translateLabels } from "@labels";
import { MARKERS_LABELS } from "./en";

export const MARKERS_LABELS_SV = translateLabels(MARKERS_LABELS, {
    'markers.today': 'Idag',
    'markers.projectStart': 'Projektstart',
    'markers.projectEnd': 'Projektslut',
    'markers.loadMarkersFailed': 'Markörerna kunde inte läsas in.',
});
