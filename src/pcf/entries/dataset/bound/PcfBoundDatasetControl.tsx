import React from 'react';
import type { IDatasetControl } from '@controls/dataset-control';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../../base';
import type { IPcfDatasetFrameParameters } from '../shared/PcfDatasetConfig';
import type { IPcfBoundDatasetRenderProps } from './PcfBoundDatasetHost';
import type { PcfBoundDatasetPlatform } from './PcfBoundDatasetPlatform';
import { PortalDatasetControl } from './portal/PortalDatasetControl';
import { PowerAppsDatasetControl } from './power-apps/PowerAppsDatasetControl';

/** What `PcfBoundDatasetEntry` hands its content. */
export interface IPcfBoundDatasetContentProps<TData = unknown> extends IPcfReactEntryProps {
    platform: PcfBoundDatasetPlatform<TData>;
}

export interface IPcfBoundDatasetControlProps<TData = unknown> extends IPcfBoundDatasetContentProps<TData> {
    /** Draws the control, such as `PcfBoundDatasetGrid`. */
    onRenderControl: (props: IPcfBoundDatasetRenderProps) => JSX.Element | null;
    /** Called with each mount's dataset control before it loads, never with a host's own. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

export type PcfBoundDatasetFrameHost<TData = unknown> = PcfFrameHost<IPcfBoundDatasetContentProps<TData>>;

/**
 * Declares the frame a bound dataset PCF draws in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param onRenderControl Draws the control, such as `PcfBoundDatasetGrid`.
 */
export const createPcfBoundDatasetFrame = <TData = unknown,>(key: string, onRenderControl: (props: IPcfBoundDatasetRenderProps) => JSX.Element | null, parameters?: IPcfDatasetFrameParameters<TData>): PcfBoundDatasetFrameHost<TData> =>
    createPcfFrame<IPcfBoundDatasetContentProps<TData>>(key, props => <PcfBoundDatasetControl {...props} onSetup={parameters?.onSetup} onRenderControl={onRenderControl} />);

/** Draws the control on the dataset control of the host the entry is in. */
export const PcfBoundDatasetControl = <TData,>(props: IPcfBoundDatasetControlProps<TData>) => {
    const { platform } = props;
    if (platform.kind === 'portal') {
        return <PortalDatasetControl platform={platform}>{props.onRenderControl({ getRecordCommands: platform.host.getRecordCommands })}</PortalDatasetControl>;
    }
    return <PowerAppsDatasetControl {...props} platform={platform}>{props.onRenderControl({ getRecordCommands: (recordIds, commandButtonIds) => platform.getRecordCommands(recordIds, commandButtonIds) })}</PowerAppsDatasetControl>;
};
