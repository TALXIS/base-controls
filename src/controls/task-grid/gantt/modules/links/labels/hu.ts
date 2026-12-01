import { translateLabels } from "@labels";
import { LINKS_LABELS } from "./en";

export const LINKS_LABELS_HU = translateLabels(LINKS_LABELS, {
    'links.confirmDeleteLink': 'Törli a(z) {{ predecessor }} → {{ successor }} függőséget?',
    'links.linkStart': ' (kezdés)',
    'links.linkEnd': ' (befejezés)',
    'links.predecessor': 'Előd',
    'links.successor': 'Utód',
    'links.finishToStart': 'Befejezés–kezdés',
    'links.startToStart': 'Kezdés–kezdés',
    'links.finishToFinish': 'Befejezés–befejezés',
    'links.startToFinish': 'Kezdés–befejezés',
    'links.refusedSelf': 'Egy feladat nem függhet önmagától.',
    'links.refusedDuplicate': 'Ezek a feladatok már össze vannak kapcsolva.',
    'links.refusedCycle': 'Ez a kapcsolat hurkot hozna létre.',
    'links.refusedSaving': 'Várjon, amíg a feladatok mentése befejeződik.',
    'links.refused': 'Ez a kapcsolat nem hozható létre.',
});
