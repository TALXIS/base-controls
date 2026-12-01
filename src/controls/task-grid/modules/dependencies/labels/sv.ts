import { translateLabels } from "@labels";
import { DEPENDENCIES_LABELS } from "./en";

export const DEPENDENCIES_LABELS_SV = translateLabels(DEPENDENCIES_LABELS, {
    'dependencies.predecessors': 'Föregångare',
    'dependencies.successors': 'Efterföljare',
    'dependencies.dependenciesFailed': 'Beroendet kunde inte sparas.',
    'dependencies.loadDependenciesFailed': 'Beroendena kunde inte läsas in.',
});
