import { translateLabels } from "@labels";
import { PCF_HOST_DATASET_LABELS } from "./en";

export const PCF_HOST_DATASET_LABELS_HU = translateLabels(PCF_HOST_DATASET_LABELS, {
    'pcfHostDataset.commandRecordsLimit': 'A parancsok csak a(z) {{count}} kijelölt rekord közül az első {{max}} rekordra vonatkoznak.',
});
