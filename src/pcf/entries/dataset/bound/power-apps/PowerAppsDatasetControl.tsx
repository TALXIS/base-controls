import React from 'react';
import { FetchXmlDataProvider, IColumn, IDataProvider, IFormatting } from '@talxis/client-libraries';
import { DatasetControl, IDatasetControl, IDatasetControlStore, IDatasetControlViewParameters, useDatasetControl } from '@controls/dataset-control';
import { DatasetControlState } from '@controls/dataset-control/runtime/DatasetControlState';
import { IStateStore, useStateStore } from '@core';
import { usePcfContext } from '@pcf';
import { DATASET_CONTROL_STATE_KEY, IPcfDatasetFrameParameters, IPcfDatasetView } from '../../shared/PcfDatasetConfig';
import { resolvePcfBoundDatasetView } from '../PcfBoundDatasetBindings';
import type { IPcfReactEntryProps } from '../../../base';
import { MAX_COMMAND_RECORDS } from './PowerAppsDatasetBridge';
import type { PowerAppsDatasetPlatform } from './PowerAppsDatasetPlatform';
import { POWER_APPS_DATASET_LABELS } from './labels';

interface IPowerAppsDatasetControlProps<TData> extends IPcfReactEntryProps, IPcfDatasetFrameParameters<TData> {
    platform: PowerAppsDatasetPlatform<TData, any>;
    children: React.ReactNode;
}

//Power Apps draws the rest of the header, so turning those parts on does nothing
const DEFAULT_VIEW_PARAMETERS: Required<IDatasetControlViewParameters> = {
    enableViewSwitcher: false,
    enableCommandBar: false,
    enableEditColumns: false,
    enableQuickFind: false,
    enablePagination: true,
    enablePageSizeSwitcher: true,
    enableRecordCount: true,
};

const HOST_QUERY_KEY_STATE_KEY = 'hostQueryKey';

const COMMAND_RECORDS_LIMIT_NOTIFICATION_ID = 'command-records-limit';

/** The dataset control of a bound PCF in Power Apps, which draws most of the header itself. */
export const PowerAppsDatasetControl = <TData,>(props: IPowerAppsDatasetControlProps<TData>) => {
    const { formatting } = usePcfContext();
    const stateStore = useStateStore();

    const onLoad = async (control: IDatasetControl<TData>): Promise<IDatasetControlStore<TData>> => {
        const { platform } = props;
        const { view, metadata } = await platform.loadConfig(control);
        //in a frame, the provider has to come from the frame's own copy of the libraries
        const provider = new FetchXmlDataProvider({ fetchXml: '', formatting });
        platform.attach(provider);
        showCommandRecordsLimit(control, provider, formatting);
        const keptView = keepState({ ...view, parameters: { ...DEFAULT_VIEW_PARAMETERS, ...view.parameters } }, stateStore, platform.hostQueryKey);
        return {
            provider,
            getViews: async () => [{ id: keptView.id, name: keptView.name }],
            getView: async (_viewId, provider) => await resolvePcfBoundDatasetView(provider, { view: keptView, metadata }, keptView.dataSource as string),
        };
    };

    return <DatasetControl.Root onSetup={props.onSetup} onLoad={onLoad} height={props.height} stateKey={DATASET_CONTROL_STATE_KEY}>
        <PowerAppsDatasetControlParts>{props.children}</PowerAppsDatasetControlParts>
    </DatasetControl.Root>;
};

//under the root, where the open view's parameters can be read
const PowerAppsDatasetControlParts = (props: { children: React.ReactNode }) => {
    const parameters = useDatasetControl().getView()?.parameters ?? {};
    const isFooterStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount;
    return <>
        {parameters.enableEditColumns && <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.EditColumns />
            </DatasetControl.Header.End>
        </DatasetControl.Header>}
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            {props.children}
        </DatasetControl.Body>
        {(isFooterStartShown || parameters.enablePagination) && <DatasetControl.Footer>
            {isFooterStartShown && <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher enablePageSizeChange={!!parameters.enablePageSizeSwitcher} enableRecordCount={!!parameters.enableRecordCount} />
            </DatasetControl.Footer.Start>}
            {parameters.enablePagination && <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>}
        </DatasetControl.Footer>}
    </>;
};

//the host owns quick find, and the columns unless the user can edit them here
const keepState = <TData,>(view: IPcfDatasetView<TData>, stateStore: IStateStore, hostQueryKey: string): IPcfDatasetView<TData> => {
    const isSameHostQuery = stateStore.get<string>(HOST_QUERY_KEY_STATE_KEY) === hostQueryKey;
    stateStore.set(HOST_QUERY_KEY_STATE_KEY, hostQueryKey);
    const state = new DatasetControlState({ store: stateStore.scope(DATASET_CONTROL_STATE_KEY) });
    const kept = state.getProviderState(view.id);
    if (!kept) {
        return view;
    }
    const { columns = [], linking, searchQuery, ...query } = kept;
    if (isSameHostQuery && view.parameters?.enableEditColumns) {
        state.setProviderState(view.id, { ...query, columns: kept.columns, linking });
        return view;
    }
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
            text: control.getLabels(POWER_APPS_DATASET_LABELS).get('powerAppsDataset.commandRecordsLimit', { max: formatting.formatInteger(MAX_COMMAND_RECORDS), count: formatting.formatInteger(count) }),
        });
    };
    provider.addEventListener('onRecordsSelected', showLimit);
    showLimit();
};
