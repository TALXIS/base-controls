import React from 'react';
import { useDatasetControl } from '@controls/dataset-control';
import { createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters, PcfDatasetControlGrid } from '../PcfDatasetControlGrid';
import type { IPcfDatasetBindingBodyProps } from './PcfDatasetBindingFrame';
import { createPowerAppsInlineRibbonModule, IPowerAppsInlineRibbonParameters } from './power-apps/PowerAppsInlineRibbon';
import { MAX_COMMAND_RECORDS } from './power-apps/PowerAppsDatasetBridge';

/** The grid's setup a view of the dataset binding carries in `control.parameters`. */
export interface IPcfDatasetBindingGridParameters extends IPcfDatasetControlGridParameters {
    /** Shows these host commands in the rows. */
    inlineRibbon?: Omit<IPowerAppsInlineRibbonParameters, 'getRecordCommands'>;
}

/** The grid a data-set-bound PCF draws, saving every edit as it is made. */
export const PcfDatasetBindingGrid = (props: IPcfDatasetBindingBodyProps) => {
    const parameters = (useDatasetControl().getView()?.control?.parameters ?? {}) as IPcfDatasetBindingGridParameters;
    //the host's commands act on at most this many records
    const maxSelectedRecords = Math.min(parameters.grouping?.maxSelectedRecords ?? MAX_COMMAND_RECORDS, MAX_COMMAND_RECORDS);
    const grouping = parameters.grouping && { ...parameters.grouping, maxSelectedRecords };
    const modules = createPcfDatasetControlGridModules({ ...parameters, grouping, enableAutoSave: true });
    if (parameters.inlineRibbon) {
        modules.push(createPowerAppsInlineRibbonModule({ ...parameters.inlineRibbon, getRecordCommands: props.getRecordCommands }));
    }
    return <PcfDatasetControlGrid modules={modules} />;
};
