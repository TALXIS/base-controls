import React from 'react';
import { FetchXmlDataProvider, IColumn, ICommand, IDataProvider, IFormatting } from '@talxis/client-libraries';
import { DatasetControl, IDatasetControl, IDatasetControlStore, useDatasetControl } from '@controls/dataset-control';
import { DatasetControlState } from '@controls/dataset-control/runtime/DatasetControlState';
import { IStateStore, useStateStore } from '@core';
import { usePcfContext } from '@pcf';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../../root';
import type { IPcfDatasetControlFrameParameters } from '../PcfDatasetControl';
import { DATASET_CONTROL_STATE_KEY, IPcfBindingConfig, IPcfBindingView } from '../PcfBindings';
import type { IInlineRibbonParameters } from './InlineRibbon';
import { MAX_COMMAND_RECORDS } from './power-apps/PowerAppsDatasetBridge';
import { PCF_HOST_DATASET_LABELS } from './labels';
import { resolvePcfHostDatasetView } from './PcfHostDataset';

/** The host's view as the frame resolves it. */
export interface IPcfHostDatasetFrameConfig<TData = unknown> {
    view: IPcfBindingView<TData>;
    metadata?: IPcfBindingConfig['metadata'];
}

/** What `PcfHostDatasetEntry` hands its frame. */
export interface IPcfHostDatasetFrameProps<TData = unknown> extends IPcfReactEntryProps {
    onLoadConfig: (control: IDatasetControl<TData>) => Promise<IPcfHostDatasetFrameConfig<TData>>;
    /** Identifies the host's query as the PCF mounted; state kept for another one comes back only in part. */
    hostQueryKey: string;
    /** Fires when a mount creates its provider, before it loads. */
    onProviderCreated: (provider: IDataProvider) => void;
    /** Asks the host for its commands on the records, as if they were selected. */
    getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => Promise<ICommand[]>;
}

/** What the host data-set frame hands the body it draws. */
export interface IPcfHostDatasetBodyProps {
    getRecordCommands: IInlineRibbonParameters['getRecordCommands'];
}

const HOST_QUERY_KEY_STATE_KEY = 'hostQueryKey';

const COMMAND_RECORDS_LIMIT_NOTIFICATION_ID = 'command-records-limit';

export type PcfHostDatasetFrameHost<TData = unknown> = PcfFrameHost<IPcfHostDatasetFrameProps<TData>>;

/**
 * Declares the frame a data-set-bound PCF renders its dataset control in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param onRenderControl Draws the control inside `DatasetControl.Body`, such as `PcfHostDatasetGrid`.
 */
export const createPcfHostDatasetFrame = <TData = unknown,>(key: string, onRenderControl: (props: IPcfHostDatasetBodyProps) => JSX.Element | null, parameters?: IPcfDatasetControlFrameParameters<TData>): PcfHostDatasetFrameHost<TData> =>
    createPcfFrame<IPcfHostDatasetFrameProps<TData>>(key, props => <PcfHostDatasetControl {...props} onSetup={parameters?.onSetup}>{onRenderControl({ getRecordCommands: props.getRecordCommands })}</PcfHostDatasetControl>);

//the frame runs its own copy of the libraries, so the provider has to be created in it
export const PcfHostDatasetControl = <TData,>(props: IPcfHostDatasetFrameProps<TData> & IPcfDatasetControlFrameParameters<TData> & { children: React.ReactNode }) => {
    const { formatting } = usePcfContext();
    const stateStore = useStateStore();

    const onLoad = async (control: IDatasetControl<TData>): Promise<IDatasetControlStore<TData>> => {
        const { view, metadata } = await props.onLoadConfig(control);
        const provider = new FetchXmlDataProvider({ fetchXml: '', formatting });
        props.onProviderCreated(provider);
        showCommandRecordsLimit(control, provider, formatting);
        const keptView = keepState(view, stateStore, props.hostQueryKey);
        return {
            provider,
            getViews: async () => [{ id: keptView.id, name: keptView.name }],
            getView: async (_viewId, provider) => await resolvePcfHostDatasetView(provider, { view: keptView, metadata }, keptView.dataSource as string),
        };
    };

    //the host draws the view switcher, quick find, column editing and commands above it
    return <DatasetControl.Root onSetup={props.onSetup} onLoad={onLoad} height={props.height} stateKey={DATASET_CONTROL_STATE_KEY}>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            {props.children}
        </DatasetControl.Body>
        <PcfHostDatasetFooter />
    </DatasetControl.Root>;
};

//the open view's parameters pick the parts
const PcfHostDatasetFooter = () => {
    const parameters = useDatasetControl().getView()?.parameters ?? {};
    const isFooterStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount;
    if (!isFooterStartShown && !parameters.enablePagination) {
        return null;
    }
    return <DatasetControl.Footer>
        {isFooterStartShown && <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher enablePageSizeChange={!!parameters.enablePageSizeSwitcher} enableRecordCount={!!parameters.enableRecordCount} />
        </DatasetControl.Footer.Start>}
        {parameters.enablePagination && <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>}
    </DatasetControl.Footer>;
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
const showCommandRecordsLimit = (control: IDatasetControl, provider: IDataProvider, formatting: IFormatting): void => {
    const { notifications } = control;
    const showLimit = () => {
        const count = provider.getSelectedRecordIds().length;
        if (count <= MAX_COMMAND_RECORDS) {
            notifications.remove(COMMAND_RECORDS_LIMIT_NOTIFICATION_ID);
            return;
        }
        notifications.add({
            id: COMMAND_RECORDS_LIMIT_NOTIFICATION_ID,
            level: 'WARNING',
            text: control.getLabels(PCF_HOST_DATASET_LABELS).get('pcfHostDataset.commandRecordsLimit', { max: formatting.formatInteger(MAX_COMMAND_RECORDS), count: formatting.formatInteger(count) }),
        });
    };
    provider.addEventListener('onRecordsSelected', showLimit);
    showLimit();
};
