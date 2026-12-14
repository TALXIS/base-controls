import { defineLabels } from "@labels";

/** Every localizable string the host data-set frame renders. */
export const PCF_HOST_DATASET_LABELS = defineLabels({
    /** What the frame says while more records are selected than the host's commands take. */
    'pcfHostDataset.commandRecordsLimit': 'Commands act only on the first {{max}} of the {{count}} selected records.',
});
