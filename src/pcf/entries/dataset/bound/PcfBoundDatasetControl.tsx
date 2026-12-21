import React from 'react';
import { IDatasetControl, IDatasetControlViewParameters, useDatasetControl } from '@controls/dataset-control';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../../base';
import type { IPcfDatasetFrameParameters } from '../shared/PcfDatasetConfig';
import type { IPcfBoundDatasetHost } from './PcfBoundDatasetHost';
import type { PcfBoundDatasetPlatform } from './PcfBoundDatasetPlatform';
import { PortalDatasetControl, PortalDatasetLayout } from './portal/PortalDatasetControl';
import { PowerAppsDatasetControl, PowerAppsDatasetLayout } from './power-apps/PowerAppsDatasetControl';

/** What `PcfBoundDatasetEntry` hands its content. */
export interface IPcfBoundDatasetContentProps<TData = unknown> extends IPcfReactEntryProps {
    platform: PcfBoundDatasetPlatform<TData>;
}

/** What `onRender` is handed, in Power Apps and the Portal. */
export interface IPcfBoundDatasetControlRenderProps {
    /** The open view's parameters, with the defaults applied. */
    parameters: IDatasetControlViewParameters;
    platform: PcfBoundDatasetPlatform;
    getRecordCommands: IPcfBoundDatasetHost['getRecordCommands'];
}

export interface IPcfBoundDatasetControlProps<TData = unknown> extends IPcfBoundDatasetContentProps<TData> {
    /** Draws the parts under the dataset control, such as `PcfBoundDatasetLayout` around `PcfBoundDatasetGrid`. */
    onRender: (props: IPcfBoundDatasetControlRenderProps) => JSX.Element;
    /** Called with each mount's dataset control before it loads, never with a host's own. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

export type PcfBoundDatasetFrameHost<TData = unknown> = PcfFrameHost<IPcfBoundDatasetContentProps<TData>>;

/**
 * Declares the frame a bound dataset PCF draws in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param onRender Draws the parts under the dataset control, such as `PcfBoundDatasetLayout` around `PcfBoundDatasetGrid`.
 */
export const createPcfBoundDatasetFrame = <TData = unknown,>(key: string, onRender: IPcfBoundDatasetControlProps<TData>['onRender'], parameters?: IPcfDatasetFrameParameters<TData>): PcfBoundDatasetFrameHost<TData> =>
    createPcfFrame<IPcfBoundDatasetContentProps<TData>>(key, props => <PcfBoundDatasetControl {...props} onSetup={parameters?.onSetup} onRender={onRender} />);

/** Draws `onRender` on the dataset control of the host the entry is in. */
export const PcfBoundDatasetControl = <TData,>(props: IPcfBoundDatasetControlProps<TData>) => {
    const { platform } = props;
    const parts = <PcfBoundDatasetControlParts platform={platform} onRender={props.onRender} />;
    if (platform.kind === 'portal') {
        return <PortalDatasetControl platform={platform}>{parts}</PortalDatasetControl>;
    }
    return <PowerAppsDatasetControl {...props} platform={platform}>{parts}</PowerAppsDatasetControl>;
};

/** The built-in parts of the host the PCF is in; `children` go in the body. */
export const PcfBoundDatasetLayout = (props: IPcfBoundDatasetControlRenderProps & { children?: React.ReactNode }) =>
    props.platform.kind === 'portal' ? <PortalDatasetLayout parameters={props.parameters}>{props.children}</PortalDatasetLayout> : <PowerAppsDatasetLayout parameters={props.parameters}>{props.children}</PowerAppsDatasetLayout>;

//under the dataset control, where the open view's parameters can be read
const PcfBoundDatasetControlParts = (props: Pick<IPcfBoundDatasetControlProps, 'platform' | 'onRender'>) => {
    const { platform } = props;
    const parameters = useDatasetControl().getView()?.parameters ?? {};
    return props.onRender({ parameters, platform, getRecordCommands: (recordIds, commandButtonIds) => platform.getRecordCommands(recordIds, commandButtonIds) });
};
