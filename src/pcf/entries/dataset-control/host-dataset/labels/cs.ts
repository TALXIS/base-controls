import { translateLabels } from "@labels";
import { PCF_HOST_DATASET_LABELS } from "./en";

export const PCF_HOST_DATASET_LABELS_CS = translateLabels(PCF_HOST_DATASET_LABELS, {
    'pcfHostDataset.commandRecordsLimit': 'Příkazy se použijí jen na prvních {{max}} z {{count}} vybraných záznamů.',
});
