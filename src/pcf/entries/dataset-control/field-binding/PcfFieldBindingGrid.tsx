import React from 'react';
import { useDatasetControl } from '@controls/dataset-control';
import { createPcfDatasetControlGridModules, IPcfDatasetControlGridParameters, PcfDatasetControlGrid } from '../PcfDatasetControlGrid';

/** The grid a field-bound PCF draws. */
export const PcfFieldBindingGrid = () => {
    const parameters = (useDatasetControl().getView()?.control?.parameters ?? {}) as IPcfDatasetControlGridParameters;
    return <PcfDatasetControlGrid modules={createPcfDatasetControlGridModules(parameters)} />;
};
