import type { IPcfHostDatasetBody } from '../PcfHostDataset';
import { getPcfHostDatasetGridControl, IPcfHostDatasetGridParameters } from '../PcfHostDatasetGrid';

const DEFAULT_MAX_SELECTION_GROUP_LOADS = 50;

/** The grid as a Power Apps dataset-bound PCF draws it, with no Save of the host's to wait for. */
export const POWER_APPS_GRID_BODY: IPcfHostDatasetBody = {
    getControl: getPcfHostDatasetGridControl,
    getFinalControl: control => {
        const parameters = control.parameters as IPcfHostDatasetGridParameters;
        const grouping = parameters.grouping && { ...parameters.grouping, maxSelectionGroupLoads: parameters.grouping.maxSelectionGroupLoads ?? DEFAULT_MAX_SELECTION_GROUP_LOADS };
        return { ...control, parameters: { ...parameters, enableAutoSave: true, grouping } };
    },
};
