import React from 'react';
import type { IDatasetControlViewParameters } from '@controls/dataset-control';
import { DatasetControlContext } from '@controls/dataset-control/adapters/root/context';
import { PcfDatasetFooter } from '../../shared/PcfDatasetFooter';
import type { PortalDatasetPlatform } from './PortalDatasetPlatform';

interface IPortalDatasetControlProps {
    platform: PortalDatasetPlatform;
    children: React.ReactNode;
}

/** The dataset control the Portal hands over. */
export const PortalDatasetControl = (props: IPortalDatasetControlProps) =>
    <DatasetControlContext.Provider value={props.platform.host.datasetControl}>{props.children}</DatasetControlContext.Provider>;

/** The Portal draws its own header, so the PCF draws the footer. */
export const PortalDatasetLayout = (props: { parameters: IDatasetControlViewParameters; children?: React.ReactNode }) => <>
    {props.children}
    <PcfDatasetFooter parameters={props.parameters} />
</>;
