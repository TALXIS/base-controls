import React from 'react';
import { DatasetControlContext } from '@controls/dataset-control/adapters/root/context';
import type { PortalDatasetPlatform } from './PortalDatasetPlatform';

interface IPortalDatasetControlProps {
    platform: PortalDatasetPlatform;
    children: React.ReactNode;
}

/** The dataset control the Portal hands over. */
export const PortalDatasetControl = (props: IPortalDatasetControlProps) =>
    <DatasetControlContext.Provider value={props.platform.host.datasetControl}>{props.children}</DatasetControlContext.Provider>;

/** The Portal draws its own header and footer, so only `children` are drawn. */
export const PortalDatasetLayout = (props: { children?: React.ReactNode }) => <>{props.children}</>;
