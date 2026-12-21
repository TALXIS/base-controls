import { translateLabels } from "@labels";
import { DEPENDENCIES_LABELS } from "./en";

export const DEPENDENCIES_LABELS_HU = translateLabels(DEPENDENCIES_LABELS, {
    'dependencies.predecessors': 'Elődök',
    'dependencies.successors': 'Utódok',
    'dependencies.dependenciesFailed': 'A függőség nem menthető.',
    'dependencies.loadDependenciesFailed': 'A függőségek nem tölthetők be.',
});
