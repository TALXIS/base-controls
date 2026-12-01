import { translateLabels } from "@labels";
import { TEMPLATES_LABELS } from "./en";

export const TEMPLATES_LABELS_HU = translateLabels(TEMPLATES_LABELS, {
    'templates.task': 'Feladat',
    'templates.fromTemplate': 'Sablonból',
    'templates.saveAsTemplate': 'Mentés sablonként',
    'templates.searchTemplates': 'Sablonok keresése',
    'templates.noTemplates': 'Nincsenek sablonok',
    'templates.name': 'Név',
    'templates.savingTemplate': 'Sablon mentése...',
    'templates.creatingTasks': 'Feladatok létrehozása sablonból...',
    'templates.templatesFailed': 'A sablon nem használható.',
});
