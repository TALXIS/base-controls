import type { IPcfDatasetBindingBody } from '../PcfDatasetBinding';
import { getPcfDatasetBindingGridControl, IPcfDatasetBindingGridParameters } from '../PcfDatasetBindingGrid';
import { MAX_COMMAND_RECORDS } from './PowerAppsDatasetBridge';

/** The grid as a Power Apps dataset-bound PCF draws it, with no Save of the host's to wait for. */
export const POWER_APPS_GRID_BODY: IPcfDatasetBindingBody = {
    getControl: getPcfDatasetBindingGridControl,
    getFinalControl: control => {
        const parameters = control.parameters as IPcfDatasetBindingGridParameters;
        //the host's commands act on at most this many records
        const grouping = parameters.grouping && { ...parameters.grouping, maxSelectedRecords: Math.min(parameters.grouping.maxSelectedRecords ?? MAX_COMMAND_RECORDS, MAX_COMMAND_RECORDS) };
        return { ...control, parameters: { ...parameters, enableAutoSave: true, grouping } };
    },
};
