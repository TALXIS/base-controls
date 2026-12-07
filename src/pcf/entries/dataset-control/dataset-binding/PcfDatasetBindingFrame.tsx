import React from 'react';
import { FetchXmlDataProvider, IColumn, ICommand, IDataProvider, IFormatting } from '@talxis/client-libraries';
import { DatasetControl, IDatasetControl, IDatasetControlStore } from '@controls/dataset-control';
import { DatasetControlState } from '@controls/dataset-control/runtime/DatasetControlState';
import { IRuntimeNotifications, IStateStore, useStateStore } from '@core';
import { usePcfContext } from '@pcf';
import { createPcfFrame, IPcfFrameProps, PcfFrameHost } from '../../root';
import { DATASET_CONTROL_STATE_KEY, IPcfBindingConfig, IPcfBindingView } from '../PcfDatasetControlEntry';
import type { IPowerAppsInlineRibbonParameters } from './power-apps/PowerAppsInlineRibbon';
import { MAX_COMMAND_RECORDS } from './power-apps/PowerAppsDatasetBridge';
import { PCF_DATASET_BINDING_LABELS } from './labels';
import { resolvePcfDatasetBindingView } from './PcfDatasetBinding';

/** The host's view as the frame resolves it. */
export interface IPcfDatasetBindingFrameConfig<TData = unknown> {
    view: IPcfBindingView<TData>;
    metadata?: IPcfBindingConfig['metadata'];
}

/** What the dataset binding entry hands its frame. */
export interface IPcfDatasetBindingFrameProps<TData = unknown> extends IPcfFrameProps {
    onLoadConfig: (control: IDatasetControl<TData>) => Promise<IPcfDatasetBindingFrameConfig<TData>>;
    enablePagination: boolean;
    enablePageSizeSwitcher: boolean;
    /** Identifies the host's query as the PCF mounted; state kept for another one comes back only in part. */
    hostQueryKey: string;
    /** Fires when a mount creates its provider, before it loads. */
    onProviderCreated: (provider: IDataProvider) => void;
    /** Asks the host for its commands on the records, as if they were selected. */
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
}

/** What the dataset binding frame hands the body it draws. */
export interface IPcfDatasetBindingBodyProps {
    getRecordCommands: IPowerAppsInlineRibbonParameters['getRecordCommands'];
}

const HOST_QUERY_KEY_STATE_KEY = 'hostQueryKey';

const COMMAND_RECORDS_LIMIT_NOTIFICATION_ID = 'command-records-limit';

export type PcfDatasetBindingFrameHost<TData = unknown> = PcfFrameHost<IPcfDatasetBindingFrameProps<TData>>;

/**
 * Declares the frame a data-set-bound PCF renders its dataset control in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param Body Draws the records inside `DatasetControl.Body`, such as `PcfDatasetBindingGrid`.
 */
export const createPcfDatasetBindingFrame = <TData = unknown,>(key: string, Body: React.ComponentType<IPcfDatasetBindingBodyProps>): PcfDatasetBindingFrameHost<TData> =>
    createPcfFrame<IPcfDatasetBindingFrameProps<TData>>(key, props => <PcfDatasetBindingDatasetControl {...props}><Body getRecordCommands={props.getRecordCommands} /></PcfDatasetBindingDatasetControl>);

//the frame runs its own copy of the libraries, so the provider has to be created in it
const PcfDatasetBindingDatasetControl = <TData,>(props: IPcfDatasetBindingFrameProps<TData> & { children: React.ReactNode }) => {
    const { formatting } = usePcfContext();
    const stateStore = useStateStore();

    const onLoad = async (control: IDatasetControl<TData>): Promise<IDatasetControlStore<TData>> => {
        const { view, metadata } = await props.onLoadConfig(control);
        const provider = new FetchXmlDataProvider({ fetchXml: '', formatting });
        props.onProviderCreated(provider);
        control.parts.observe('notifications', notifications => attachCommandRecordsLimit(control, provider, notifications, formatting));
        const keptView = keepState(view, stateStore, props.hostQueryKey);
        return {
            provider,
            getViews: async () => [{ id: keptView.id, name: keptView.name }],
            getView: async (_viewId, provider) => await resolvePcfDatasetBindingView(provider, { view: keptView, metadata }, keptView.dataSource as string),
        };
    };

    //the host draws the view switcher, quick find, column editing and commands above it
    return <DatasetControl onLoad={onLoad} height={props.height} stateKey={DATASET_CONTROL_STATE_KEY}>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            {props.children}
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                {props.enablePageSizeSwitcher && <DatasetControl.PageSizeSwitcher />}
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                {props.enablePagination && <DatasetControl.Pagination />}
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl>;
};

//the host owns the columns and quick find, so only the user's layout of the host's columns is kept
const keepState = <TData,>(view: IPcfBindingView<TData>, stateStore: IStateStore, hostQueryKey: string): IPcfBindingView<TData> => {
    const isSameHostQuery = stateStore.get<string>(HOST_QUERY_KEY_STATE_KEY) === hostQueryKey;
    stateStore.set(HOST_QUERY_KEY_STATE_KEY, hostQueryKey);
    const state = new DatasetControlState({ store: stateStore.scope(DATASET_CONTROL_STATE_KEY) });
    const kept = state.getProviderState(view.id);
    if (!kept) {
        return view;
    }
    const { columns = [], linking, searchQuery, ...query } = kept;
    //the user changed the view, columns or filters on the host since
    state.setProviderState(view.id, isSameHostQuery ? query : { pageSize: query.pageSize });
    const layouts = new Map(columns.map(column => [column.name, getColumnLayout(column)]));
    return { ...view, columns: view.columns?.map(column => ({ ...column, ...layouts.get(column.name) })) };
};

const getColumnLayout = ({ visualSizeFactor, grouping, aggregation }: IColumn): Partial<IColumn> => ({ visualSizeFactor, grouping, aggregation });

//the bridge hands the host only the first selected records
const attachCommandRecordsLimit = (control: IDatasetControl, provider: IDataProvider, notifications: IRuntimeNotifications, formatting: IFormatting): () => void => {
    const showLimit = () => {
        const count = provider.getSelectedRecordIds().length;
        if (count <= MAX_COMMAND_RECORDS) {
            notifications.remove(COMMAND_RECORDS_LIMIT_NOTIFICATION_ID);
            return;
        }
        notifications.add({
            id: COMMAND_RECORDS_LIMIT_NOTIFICATION_ID,
            level: 'WARNING',
            text: control.getLabels(PCF_DATASET_BINDING_LABELS).get('pcfDatasetBinding.commandRecordsLimit', { max: formatting.formatInteger(MAX_COMMAND_RECORDS), count: formatting.formatInteger(count) }),
        });
    };
    const removeListener = provider.addEventListener('onRecordsSelected', showLimit);
    showLimit();
    return () => {
        removeListener();
        notifications.remove(COMMAND_RECORDS_LIMIT_NOTIFICATION_ID);
    };
};
