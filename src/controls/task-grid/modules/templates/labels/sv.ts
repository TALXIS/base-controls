import { translateLabels } from "@labels";
import { TEMPLATES_LABELS } from "./en";

export const TEMPLATES_LABELS_SV = translateLabels(TEMPLATES_LABELS, {
    'templates.task': 'Uppgift',
    'templates.fromTemplate': 'Från mall',
    'templates.saveAsTemplate': 'Spara som mall',
    'templates.searchTemplates': 'Sök mallar',
    'templates.noTemplates': 'Inga mallar hittades',
    'templates.name': 'Namn',
    'templates.savingTemplate': 'Sparar mall...',
    'templates.creatingTasks': 'Skapar uppgifter från mall...',
    'templates.templatesFailed': 'Mallen kunde inte användas.',
});
