import { translateLabels } from "@labels";
import { GANTT_LABELS } from "./en";

export const GANTT_LABELS_SV = translateLabels(GANTT_LABELS, {
    'gantt.zoomSlider': 'Zoom',
    'gantt.zoomOut': 'Zooma ut',
    'gantt.zoomIn': 'Zooma in',
    'gantt.zoomToFit': 'Anpassa till vyn',
    'gantt.goToToday': 'Gå till idag',
    'gantt.showTask': 'Visa på tidslinjen',
});
