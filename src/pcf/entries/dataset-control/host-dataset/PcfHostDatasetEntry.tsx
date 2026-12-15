import React from 'react';
import type { IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl } from '@controls/dataset-control';
import { IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, PcfReactEntry } from '../../root';
import { getPcfBindingScript, IPcfBindingEntryInputs, isHomePage, isNewForm, isPartEnabled } from '../PcfBindings';
import { IPcfHostDatasetConfig, IPcfHostView, PcfHostDataset } from './PcfHostDataset';
import { IPcfHostDatasetBodyProps, IPcfHostDatasetFrameConfig, IPcfHostDatasetFrameProps, PcfHostDatasetControl } from './PcfHostDatasetFrame';
import { DatasetControlContext } from '@controls/dataset-control/adapters/root/context';
import { getPcfDatasetHost } from './PcfDatasetHost';
import { IPowerAppsDatasetInputs, PowerAppsDatasetBridge } from './power-apps/PowerAppsDatasetBridge';

export interface IPcfHostDatasetEntryInputs extends IPcfBindingEntryInputs, IPowerAppsDatasetInputs {
    /** The view's starting `parameters.enablePagination`. */
    EnablePagination?: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    /** The view's starting `parameters.enablePageSizeSwitcher`. */
    EnablePageSizeSwitcher?: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    /** The view's starting `parameters.enableRecordCount`. */
    EnableRecordCount?: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    /** JSON column definitions, laid over the host's columns by name. */
    Columns?: ComponentFramework.PropertyTypes.StringProperty;
}

interface IPcfHostDatasetEntryFrameParameters<TData> {
    /** Its `component` comes from `createPcfHostDatasetFrame`, which takes the control. */
    frame: IPcfReactEntryFrameProps<IPcfHostDatasetFrameProps<TData>>;
}

interface IPcfHostDatasetEntryRenderParameters<TData> {
    /** Draws the records in place, on the host's own dataset control where it hands one, such as `PcfHostDatasetGrid`. */
    onRenderControl: (props: IPcfHostDatasetBodyProps) => JSX.Element | null;
    /** Called with each mount's dataset control before it loads, never with a host's own. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
    frame?: never;
}

export type IPcfHostDatasetEntryParameters<IInputs = unknown, TData = unknown> = (IPcfHostDatasetEntryFrameParameters<TData> | IPcfHostDatasetEntryRenderParameters<TData>) & {
    /** Returns the view's `control`, before a script changes it. */
    onConfigureControl: (context: ComponentFramework.Context<IInputs>) => IDatasetControlViewControl;
    /** Defaults to a new form where the host hands no dataset control. */
    isUnavailable?: (context: ComponentFramework.Context<IInputs>) => boolean;
    components?: IPcfReactEntryComponents;
    mock?: IPcfReactEntryMock<IInputs>;
};

const toReactEntryParameters = <IInputs, TData>(parameters: IPcfHostDatasetEntryParameters<IInputs, TData>): IPcfReactEntryParameters<IInputs, IPcfHostDatasetFrameProps<TData>> => {
    const isUnavailable = parameters.isUnavailable ?? (context => !getPcfDatasetHost(context) && isNewForm(context));
    const { components, mock } = parameters;
    if (parameters.frame) {
        return { frame: parameters.frame, isUnavailable, components, mock };
    }
    const { onRenderControl, onSetup } = parameters;
    return { isUnavailable, components, mock, onRender: props => <PcfHostDatasetBody {...props} onSetup={onSetup} onRenderControl={onRenderControl} /> };
};

/** A PCF bound to a data-set, which a host with its own dataset control asks for its views. */
export interface IPcfHostDatasetEntry<IInputs = any> extends ComponentFramework.StandardControl<IInputs, Record<string, never>> {
    /** Runs the client API script on the view a host is opening; the host calls it before `init`. */
    loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfHostView): Promise<IPcfHostDatasetConfig>;
}

/** Whether a PCF instance is a host data-set entry, from any bundle's copy of the library. */
export const isPcfHostDatasetEntry = (pcf: ComponentFramework.StandardControl<any, any>): pcf is IPcfHostDatasetEntry => typeof (pcf as Partial<IPcfHostDatasetEntry>).loadView === 'function';

/** The entry of a PCF bound to a data-set, drawing on the host's own dataset control where it hands one. */
export class PcfHostDatasetEntry<IInputs extends IPcfHostDatasetEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPcfHostDatasetFrameProps<TData>> implements IPcfHostDatasetEntry<IInputs> {
    private _onConfigureControl: (context: ComponentFramework.Context<IInputs>) => IDatasetControlViewControl;
    private _bridge?: PowerAppsDatasetBridge;
    private _hostQueryKey?: string;
    private _bindingContext!: ComponentFramework.Context<IInputs>;
    //outlives the mounts, so a script gets the config it last set
    private _binding?: PcfHostDataset<TData>;

    constructor(parameters: IPcfHostDatasetEntryParameters<IInputs, TData>) {
        super(toReactEntryParameters(parameters));
        this._onConfigureControl = parameters.onConfigureControl;
    }

    public async loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfHostView): Promise<IPcfHostDatasetConfig> {
        return await this._getBinding(context).load(getPcfDatasetHost(context)!.datasetControl as IDatasetControl<TData>, hostView);
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        super.init(context, notifyOutputChanged, state, container);
        //the host loads the view through loadView and keeps the query
        if (getPcfDatasetHost(context)) {
            return;
        }
        this._bridge = new PowerAppsDatasetBridge({ context });
        this._getBinding(context);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        if (this._bridge) {
            this._bindingContext = context;
            this._bridge.updateView(context);
            //before our own query reaches the host
            this._hostQueryKey ??= this._bridge.getQuery().key;
        }
        super.updateView(context);
    }

    public destroy(): void {
        super.destroy();
        this._bridge?.destroy();
    }

    protected getContentProps(context: ComponentFramework.Context<IInputs>) {
        return {
            onLoadConfig: this._loadConfig,
            hostQueryKey: this._hostQueryKey!,
            onProviderCreated: (provider: IDataProvider) => this._bridge!.attach(provider),
            getRecordCommands: (recordIds: string[], commandButtonIds: string[]) => this._bridge!.getRecordCommands(recordIds, commandButtonIds),
        };
    }

    protected getHeight(context: ComponentFramework.Context<IInputs>): string | undefined {
        return super.getHeight(context) ?? (this._bridge && isHomePage(context) ? '100%' : undefined);
    }

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPcfHostDatasetFrameConfig<TData>> => {
        const query = this._bridge!.getQuery();
        const { EnablePagination, EnablePageSizeSwitcher, EnableRecordCount } = this.context.parameters;
        const parameters = {
            enablePagination: isPartEnabled(EnablePagination),
            enablePageSizeSwitcher: isPartEnabled(EnablePageSizeSwitcher),
            enableRecordCount: isPartEnabled(EnableRecordCount),
        };
        const { view, metadata } = await this._binding!.load(datasetControl, { id: query.viewId, name: query.title, columns: query.columns, parameters });
        return { view: { ...view, dataSource: query.fetchXml }, metadata };
    };

    private _getBinding(context: ComponentFramework.Context<IInputs>): PcfHostDataset<TData> {
        this._bindingContext = context;
        return this._binding ??= new PcfHostDataset<TData>({
            getBinding: name => (this._bindingContext.parameters as unknown as Record<string, ComponentFramework.PropertyTypes.Property | undefined>)[name]?.raw,
            script: getPcfBindingScript(context),
            languageId: context.userSettings.languageId,
            getControl: () => this._onConfigureControl(this._bindingContext),
        });
    }
}

//the host opened the view loadView returned
const PcfHostDatasetBody = <TData,>(props: IPcfHostDatasetFrameProps<TData> & IPcfHostDatasetEntryRenderParameters<TData>) => {
    const host = getPcfDatasetHost(props.context);
    if (host) {
        return <DatasetControlContext.Provider value={host.datasetControl}>{props.onRenderControl({ getRecordCommands: host.getRecordCommands })}</DatasetControlContext.Provider>;
    }
    return <PcfHostDatasetControl {...props}>{props.onRenderControl({ getRecordCommands: props.getRecordCommands })}</PcfHostDatasetControl>;
};
