import { translateLabels } from "@labels";
import { USER_QUERIES_LABELS } from "./en";

export const USER_QUERIES_LABELS_SV = translateLabels(USER_QUERIES_LABELS, {
    'userQueries.myViewsHeader': 'Mina vyer',
    'userQueries.saveChanges': 'Spara ändringar',
    'userQueries.saveAsNewView': 'Spara som ny vy',
    'userQueries.manageViews': 'Hantera vyer',
    'userQueries.viewName': 'Namn',
    'userQueries.delete': 'Ta bort',
    'userQueries.confirmDeleteViews': 'Vill du ta bort de valda vyerna?',
    'userQueries.close': 'Stäng',
    'userQueries.deleteFailed': 'Vyn kunde inte tas bort.',
});
