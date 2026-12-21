import { translateLabels } from "@labels";
import { TEMPLATES_LABELS } from "./en";

export const TEMPLATES_LABELS_PL = translateLabels(TEMPLATES_LABELS, {
    'templates.task': 'Zadanie',
    'templates.fromTemplate': 'Z szablonu',
    'templates.saveAsTemplate': 'Zapisz jako szablon',
    'templates.searchTemplates': 'Szukaj szablonów',
    'templates.noTemplates': 'Nie znaleziono szablonów',
    'templates.name': 'Nazwa',
    'templates.savingTemplate': 'Zapisywanie szablonu...',
    'templates.creatingTasks': 'Tworzenie zadań z szablonu...',
    'templates.templatesFailed': 'Nie udało się użyć szablonu.',
});
