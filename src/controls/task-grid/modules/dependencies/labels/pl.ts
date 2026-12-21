import { translateLabels } from "@labels";
import { DEPENDENCIES_LABELS } from "./en";

export const DEPENDENCIES_LABELS_PL = translateLabels(DEPENDENCIES_LABELS, {
    'dependencies.predecessors': 'Poprzedniki',
    'dependencies.successors': 'Następniki',
    'dependencies.dependenciesFailed': 'Nie udało się zapisać zależności.',
    'dependencies.loadDependenciesFailed': 'Nie udało się załadować zależności.',
});
