import React from 'react';
import { FetchXmlDataProvider, IDataProvider, IFormatting, IMemoryProviderEntityMetadata, MemoryDataProvider } from '@talxis/client-libraries';
import { DatasetControl, IDatasetControl, IDatasetControlStore, IDatasetControlViewDefinition, useDatasetControl } from '@controls/dataset-control';
import type { IDatasetControlViewColumn } from '@controls/dataset-control/runtime/interfaces';
import { usePcfContext } from '@pcf';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../root';
import { addColumnDefinitions, applyMetadata, DATASET_CONTROL_STATE_KEY, IPcfBindingConfig, IPcfBindingView, showColumn } from './PcfBindings';

/** The provider every view of a `PcfDatasetControlEntry` uses. */
export type PcfDatasetControlProviderKind = 'Memory' | 'FetchXml';

/** What `PcfDatasetControlEntry` hands its content, in place or in a frame. */
export interface IPcfDatasetControlProps<TData = unknown> extends IPcfReactEntryProps {
    onLoadConfig: (control: IDatasetControl<TData>) => Promise<IPcfBindingConfig<TData>>;
    providerKind: PcfDatasetControlProviderKind;
}

export interface IPcfDatasetControlRenderProps<TData = unknown> extends IPcfDatasetControlProps<TData> {
    /** Draws the control inside `DatasetControl.Body`, such as `PcfDatasetControlGrid`. */
    onRenderControl: () => JSX.Element | null;
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

export type PcfDatasetControlFrameHost<TData = unknown> = PcfFrameHost<IPcfDatasetControlProps<TData>>;

export interface IPcfDatasetControlFrameParameters<TData = unknown> {
    /** Called in the frame with each dataset control before it loads; add renderers here. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

/**
 * Declares the frame a `PcfDatasetControlEntry` renders its dataset control in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param onRenderControl Draws the control inside `DatasetControl.Body`, such as `PcfDatasetControlGrid`.
 */
export const createPcfDatasetControlFrame = <TData = unknown,>(key: string, onRenderControl: () => JSX.Element | null, parameters?: IPcfDatasetControlFrameParameters<TData>): PcfDatasetControlFrameHost<TData> =>
    createPcfFrame<IPcfDatasetControlProps<TData>>(key, props => <PcfDatasetControl {...props} onSetup={parameters?.onSetup} onRenderControl={onRenderControl} />);

/** The dataset control a `PcfDatasetControlEntry` draws, with views from its bindings. */
export const PcfDatasetControl = <TData,>(props: IPcfDatasetControlRenderProps<TData>) => {
    const { formatting } = usePcfContext();

    const onLoad = async (control: IDatasetControl<TData>): Promise<IDatasetControlStore<TData>> => {
        const { views = [], metadata } = await props.onLoadConfig(control);
        //in a frame, the provider has to come from the frame's own copy of the libraries
        const provider = createProvider(props.providerKind, metadata, formatting);
        return {
            provider,
            getViews: async () => views.map(({ id, name, group }) => ({ id, name, group })),
            getView: async (viewId, provider) => await resolveView(views.find(view => view.id === viewId)!, views, props.providerKind, metadata, provider),
        };
    };

    return <DatasetControl.Root onSetup={props.onSetup} onLoad={onLoad} height={props.height} stateKey={DATASET_CONTROL_STATE_KEY}>
        <PcfDatasetControlParts onRenderControl={props.onRenderControl} />
    </DatasetControl.Root>;
};

//the open view's parameters pick the parts
const PcfDatasetControlParts = (props: { onRenderControl: () => JSX.Element | null }) => {
    const parameters = useDatasetControl().getView()?.parameters ?? {};
    const isHeaderShown = parameters.enableViewSwitcher || parameters.enableCommandBar || parameters.enableEditColumns || parameters.enableQuickFind;
    const isFooterStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount;
    return <>
        {isHeaderShown && <DatasetControl.Header>
            <DatasetControl.Header.Start>
                {parameters.enableViewSwitcher && <DatasetControl.ViewSwitcher />}
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                {parameters.enableCommandBar && <DatasetControl.Ribbon enableRefresh />}
                {parameters.enableEditColumns && <DatasetControl.EditColumns />}
                {parameters.enableQuickFind && <DatasetControl.QuickFind />}
            </DatasetControl.Header.End>
        </DatasetControl.Header>}
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            {props.onRenderControl()}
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

const resolveView = async <TData,>(view: IPcfBindingView<TData>, views: IPcfBindingView<TData>[], kind: PcfDatasetControlProviderKind, metadata: IPcfBindingConfig['metadata'], provider: IDataProvider): Promise<IDatasetControlViewDefinition<TData>> => {
    //every mount creates its provider, so it describes the columns as the open view does
    addViewColumns(provider, kind, view, views);
    provider.setDataSource(view.dataSource);
    //with no columns set, the preload takes them from the saved query's layout or the fetchXml
    await provider.preload();
    if (kind === 'FetchXml') {
        applyMetadata(provider, metadata);
    }
    const columns = new Map<string, IDatasetControlViewColumn>(provider.getColumns().map(column => [column.name, column]));
    for (const column of view.columns ?? []) {
        columns.set(column.name, showColumn(column, columns.get(column.name)));
    }
    return { columns: [...columns.values()], grouping: view.grouping, data: view.data, control: view.control, parameters: view.parameters };
};

const createProvider = (kind: PcfDatasetControlProviderKind, metadata: IPcfBindingConfig['metadata'], formatting: IFormatting): IDataProvider => {
    if (kind === 'FetchXml') {
        //its metadata is set once Dataverse's has loaded, so the binding can read Dataverse's values
        return new FetchXmlDataProvider({ fetchXml: '', formatting });
    }
    return new MemoryDataProvider({ dataSource: [], metadata: { ...metadata } as IMemoryProviderEntityMetadata, formatting });
};

//the open view's definitions win, then the other views add what the provider lacks
const addViewColumns = <TData,>(provider: IDataProvider, kind: PcfDatasetControlProviderKind, view: IPcfBindingView<TData>, views: IPcfBindingView<TData>[]): void => {
    const viewColumns = [view, ...views.filter(other => other !== view)].flatMap(other => other.columns ?? []);
    //Dataverse knows the rest
    const addable = kind === 'FetchXml' ? viewColumns.filter(column => column.isVirtual) : viewColumns;
    addColumnDefinitions(provider, view.columns ?? [], addable);
};
