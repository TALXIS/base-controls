import { translateLabels } from "@labels";
import { GANTT_LABELS } from "./en";

export const GANTT_LABELS_PL = translateLabels(GANTT_LABELS, {
    'gantt.zoomSlider': 'Powiększenie',
    'gantt.zoomOut': 'Pomniejsz',
    'gantt.zoomIn': 'Powiększ',
    'gantt.zoomToFit': 'Dopasuj do widoku',
    'gantt.goToToday': 'Przejdź do dzisiaj',
    'gantt.showTask': 'Pokaż na osi czasu',
});
