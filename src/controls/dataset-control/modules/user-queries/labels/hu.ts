import { translateLabels } from "@labels";
import { USER_QUERIES_LABELS } from "./en";

export const USER_QUERIES_LABELS_HU = translateLabels(USER_QUERIES_LABELS, {
    'userQueries.myViewsHeader': 'Saját nézetek',
    'userQueries.saveChanges': 'Módosítások mentése',
    'userQueries.saveAsNewView': 'Mentés új nézetként',
    'userQueries.manageViews': 'Nézetek kezelése',
    'userQueries.viewName': 'Név',
    'userQueries.delete': 'Törlés',
    'userQueries.confirmDeleteViews': 'Törli a kijelölt nézeteket?',
    'userQueries.close': 'Bezárás',
    'userQueries.deleteFailed': 'A nézet nem törölhető.',
});
