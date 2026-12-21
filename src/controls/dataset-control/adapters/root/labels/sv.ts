import { translateLabels } from "@labels";
import { DATASET_CONTROL_LABELS } from "./en";

export const DATASET_CONTROL_LABELS_SV = translateLabels(DATASET_CONTROL_LABELS, {
    'dataset.unsavedChangesConfirmation': 'Den här åtgärden ignorerar alla osparade ändringar. Vill du fortsätta?',
});
