import React from 'react';
import type { ICommand, IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl } from '@controls/dataset-control';
import { DatasetControlContext } from '@controls/dataset-control/adapters/root/context';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../../base';
import type { IPcfDatasetFrameParameters } from '../shared/PcfDatasetConfig';
import { getPcfBoundDatasetHost, IPcfBoundDatasetRenderProps } from './PcfBoundDatasetHost';
import { IPowerAppsDatasetConfig, PowerAppsDatasetControl } from './power-apps/PowerAppsDatasetControl';

/** What `PcfBoundDatasetEntry` hands its content; a host's own dataset control replaces all of it. */
export interface IPcfBoundDatasetContentProps<TData = unknown> extends IPcfReactEntryProps {
    onLoadConfig: (control: IDatasetControl<TData>) => Promise<IPowerAppsDatasetConfig<TData>>;
    /** The host's query as the PCF mounted; state kept for another one is only partly restored. */
    hostQueryKey: string;
    /** Fires when a mount creates its provider, before it loads. */
    onProviderCreated: (provider: IDataProvider) => void;
    /** Asks the host for its commands on the records, as if they were selected. */
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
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

/** Draws the control on the host's own dataset control, or on one made for Power Apps. */
export const PcfBoundDatasetControl = <TData,>(props: IPcfBoundDatasetControlProps<TData>) => {
    //the Portal hands its own dataset control, Power Apps none
    const host = getPcfBoundDatasetHost(props.context);
    if (host) {
        return <DatasetControlContext.Provider value={host.datasetControl}>{props.onRenderControl({ getRecordCommands: host.getRecordCommands })}</DatasetControlContext.Provider>;
    }
    return <PowerAppsDatasetControl {...props}>{props.onRenderControl({ getRecordCommands: props.getRecordCommands })}</PowerAppsDatasetControl>;
};
