import { translateLabels } from "@labels";
import { LINKS_LABELS } from "./en";

export const LINKS_LABELS_SV = translateLabels(LINKS_LABELS, {
    'links.confirmDeleteLink': 'Ta bort beroendet {{ predecessor }} → {{ successor }}?',
    'links.linkStart': ' (start)',
    'links.linkEnd': ' (slut)',
    'links.predecessor': 'Föregångare',
    'links.successor': 'Efterföljare',
    'links.finishToStart': 'Slut till start',
    'links.startToStart': 'Start till start',
    'links.finishToFinish': 'Slut till slut',
    'links.startToFinish': 'Start till slut',
    'links.refusedSelf': 'En uppgift kan inte vara beroende av sig själv.',
    'links.refusedDuplicate': 'De här uppgifterna är redan länkade.',
    'links.refusedCycle': 'Den här länken skulle skapa en slinga.',
    'links.refusedSaving': 'Vänta tills uppgifterna har sparats.',
    'links.refused': 'Den här länken kan inte skapas.',
});
