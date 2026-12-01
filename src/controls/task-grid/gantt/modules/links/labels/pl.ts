import { translateLabels } from "@labels";
import { LINKS_LABELS } from "./en";

export const LINKS_LABELS_PL = translateLabels(LINKS_LABELS, {
    'links.confirmDeleteLink': 'Usunąć zależność {{ predecessor }} → {{ successor }}?',
    'links.linkStart': ' (początek)',
    'links.linkEnd': ' (koniec)',
    'links.predecessor': 'Poprzednik',
    'links.successor': 'Następnik',
    'links.finishToStart': 'Zakończenie–rozpoczęcie',
    'links.startToStart': 'Rozpoczęcie–rozpoczęcie',
    'links.finishToFinish': 'Zakończenie–zakończenie',
    'links.startToFinish': 'Rozpoczęcie–zakończenie',
    'links.refusedSelf': 'Zadanie nie może zależeć od samego siebie.',
    'links.refusedDuplicate': 'Te zadania są już połączone.',
    'links.refusedCycle': 'To połączenie utworzyłoby pętlę.',
    'links.refusedSaving': 'Poczekaj, aż te zadania zostaną zapisane.',
    'links.refused': 'Tego połączenia nie można utworzyć.',
});
