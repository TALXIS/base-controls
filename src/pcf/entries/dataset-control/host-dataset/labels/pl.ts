import { translateLabels } from "@labels";
import { PCF_HOST_DATASET_LABELS } from "./en";

export const PCF_HOST_DATASET_LABELS_PL = translateLabels(PCF_HOST_DATASET_LABELS, {
    'pcfHostDataset.commandRecordsLimit': 'Polecenia zostaną wykonane tylko dla pierwszych {{max}} z {{count}} wybranych rekordów.',
});
