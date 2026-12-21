import { translateLabels } from "@labels";
import { GANTT_LABELS } from "./en";

export const GANTT_LABELS_HU = translateLabels(GANTT_LABELS, {
    'gantt.zoomSlider': 'Nagyítás',
    'gantt.zoomOut': 'Kicsinyítés',
    'gantt.zoomIn': 'Nagyítás',
    'gantt.zoomToFit': 'Igazítás a nézethez',
    'gantt.goToToday': 'Ugrás a mai napra',
    'gantt.showTask': 'Megjelenítés az idővonalon',
});
