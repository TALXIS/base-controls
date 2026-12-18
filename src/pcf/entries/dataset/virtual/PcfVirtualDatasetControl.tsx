import React from 'react';
import { FetchXmlDataProvider, IDataProvider, IFormatting, IMemoryProviderEntityMetadata, MemoryDataProvider } from '@talxis/client-libraries';
import { DatasetControl, IDatasetControl, IDatasetControlStore, IDatasetControlViewDefinition, IDatasetControlViewParameters, useDatasetControl } from '@controls/dataset-control';
import type { IDatasetControlViewColumn } from '@controls/dataset-control/runtime/interfaces';
import { usePcfContext } from '@pcf';
import { createPcfFrame, IPcfReactEntryProps, PcfFrameHost } from '../../base';
import { addColumnDefinitions, applyMetadata, showColumn } from '../shared/PcfDatasetColumns';
import { DATASET_CONTROL_STATE_KEY, IPcfDatasetFrameParameters, IPcfDatasetView, PcfDatasetMetadata } from '../shared/PcfDatasetConfig';

/** The provider every view of a `PcfVirtualDatasetEntry` uses. */
export type PcfVirtualDatasetProviderKind = 'Memory' | 'FetchXml';

/** What the client API script of a virtual dataset PCF reads and sets. */
export interface IPcfVirtualDatasetConfig<TData = unknown> {
    views?: IPcfDatasetView<TData>[];
    metadata?: PcfDatasetMetadata;
}

/** What `PcfVirtualDatasetEntry` hands its content, in place or in a frame. */
export interface IPcfVirtualDatasetContentProps<TData = unknown> extends IPcfReactEntryProps {
    onLoadConfig: (control: IDatasetControl<TData>) => Promise<IPcfVirtualDatasetConfig<TData>>;
    providerKind: PcfVirtualDatasetProviderKind;
}

/** What `onRender` is handed. */
export interface IPcfVirtualDatasetControlRenderProps {
    /** The open view's parameters, with the defaults applied. */
    parameters: IDatasetControlViewParameters;
}

export interface IPcfVirtualDatasetControlProps<TData = unknown> extends IPcfVirtualDatasetContentProps<TData> {
    /** Draws the parts under `DatasetControl.Root`, such as `PcfVirtualDatasetLayout` around `PcfDatasetGrid`. */
    onRender: (props: IPcfVirtualDatasetControlRenderProps) => JSX.Element;
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
}

export type PcfVirtualDatasetFrameHost<TData = unknown> = PcfFrameHost<IPcfVirtualDatasetContentProps<TData>>;

/**
 * Declares the frame a virtual dataset PCF draws in; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param onRender Draws the parts under `DatasetControl.Root`, such as `PcfVirtualDatasetLayout` around `PcfDatasetGrid`.
 */
export const createPcfVirtualDatasetFrame = <TData = unknown,>(key: string, onRender: IPcfVirtualDatasetControlProps<TData>['onRender'], parameters?: IPcfDatasetFrameParameters<TData>): PcfVirtualDatasetFrameHost<TData> =>
    createPcfFrame<IPcfVirtualDatasetContentProps<TData>>(key, props => <PcfVirtualDatasetControl {...props} onSetup={parameters?.onSetup} onRender={onRender} />);

/** The dataset control of a virtual dataset PCF; `onRender` draws its parts. */
export const PcfVirtualDatasetControl = <TData,>(props: IPcfVirtualDatasetControlProps<TData>) => {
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
        <PcfVirtualDatasetControlParts onRender={props.onRender} />
    </DatasetControl.Root>;
};

const DEFAULT_VIEW_PARAMETERS: Required<IDatasetControlViewParameters> = {
    enableViewSwitcher: false,
    enableCommandBar: true,
    enableEditColumns: false,
    enableQuickFind: true,
    enablePagination: true,
    enablePageSizeSwitcher: true,
    enableRecordCount: true,
};

//under the root, where the open view's parameters can be read
const PcfVirtualDatasetControlParts = (props: Pick<IPcfVirtualDatasetControlProps, 'onRender'>) => props.onRender({ parameters: useDatasetControl().getView()?.parameters ?? {} });

/** The built-in parts, picked by the open view's parameters; `children` go in `DatasetControl.Body`. */
export const PcfVirtualDatasetLayout = (props: IPcfVirtualDatasetControlRenderProps & { children?: React.ReactNode }) => {
    const { parameters } = props;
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

const resolveView = async <TData,>(view: IPcfDatasetView<TData>, views: IPcfDatasetView<TData>[], kind: PcfVirtualDatasetProviderKind, metadata: PcfDatasetMetadata | undefined, provider: IDataProvider): Promise<IDatasetControlViewDefinition<TData>> => {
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
    return { columns: [...columns.values()], grouping: view.grouping, data: view.data, control: view.control, parameters: { ...DEFAULT_VIEW_PARAMETERS, ...view.parameters } };
};

const createProvider = (kind: PcfVirtualDatasetProviderKind, metadata: PcfDatasetMetadata | undefined, formatting: IFormatting): IDataProvider => {
    if (kind === 'FetchXml') {
        //its metadata is set once Dataverse's has loaded, so the binding can read Dataverse's values
        return new FetchXmlDataProvider({ fetchXml: '', formatting });
    }
    return new MemoryDataProvider({ dataSource: [], metadata: { ...metadata } as IMemoryProviderEntityMetadata, formatting });
};

//the open view's definitions win, then the other views add what the provider lacks
const addViewColumns = <TData,>(provider: IDataProvider, kind: PcfVirtualDatasetProviderKind, view: IPcfDatasetView<TData>, views: IPcfDatasetView<TData>[]): void => {
    const viewColumns = [view, ...views.filter(other => other !== view)].flatMap(other => other.columns ?? []);
    //Dataverse knows the rest
    const addable = kind === 'FetchXml' ? viewColumns.filter(column => column.isVirtual) : viewColumns;
    addColumnDefinitions(provider, view.columns ?? [], addable);
};
