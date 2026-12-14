import { defineLabels } from "@labels";

/** Every localizable string the dataset binding frame renders. */
export const PCF_DATASET_BINDING_LABELS = defineLabels({
    /** What the frame says while more records are selected than the host's commands take. */
    'pcfDatasetBinding.commandRecordsLimit': 'Commands act only on the first {{max}} of the {{count}} selected records.',
});
