import { translateLabels } from "@labels";
import { USER_QUERIES_LABELS } from "./en";

export const USER_QUERIES_LABELS_PL = translateLabels(USER_QUERIES_LABELS, {
    'userQueries.myViewsHeader': 'Moje widoki',
    'userQueries.saveChanges': 'Zapisz zmiany',
    'userQueries.saveAsNewView': 'Zapisz jako nowy widok',
    'userQueries.manageViews': 'Zarządzaj widokami',
    'userQueries.viewName': 'Nazwa',
    'userQueries.delete': 'Usuń',
    'userQueries.confirmDeleteViews': 'Czy chcesz usunąć wybrane widoki?',
    'userQueries.close': 'Zamknij',
    'userQueries.deleteFailed': 'Nie udało się usunąć widoku.',
});
