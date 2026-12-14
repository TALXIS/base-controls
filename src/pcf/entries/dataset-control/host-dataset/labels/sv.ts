import { translateLabels } from "@labels";
import { PCF_HOST_DATASET_LABELS } from "./en";

export const PCF_HOST_DATASET_LABELS_SV = translateLabels(PCF_HOST_DATASET_LABELS, {
    'pcfHostDataset.commandRecordsLimit': 'Kommandon gäller bara de första {{max}} av de {{count}} valda posterna.',
});
