import React from 'react';
import type { IDataProvider } from '@talxis/client-libraries';
import type { IDatasetControl, IDatasetControlViewControl } from '@controls/dataset-control';
import { IPcfReactEntryComponents, IPcfReactEntryFrameProps, IPcfReactEntryMock, IPcfReactEntryParameters, PcfReactEntry } from '../../base';
import { isHomePage, isNewForm } from '../../base/PcfPage';
import { getPcfDatasetScript } from '../shared/PcfDatasetConfig';
import { IPcfDatasetEntryInputs, PcfFlagProperty, toFlag, withoutUnset } from '../shared/PcfDatasetInputs';
import { IPcfBoundDatasetConfig, IPcfBoundDatasetHostView, PcfBoundDatasetBindings } from './PcfBoundDatasetBindings';
import { IPowerAppsDatasetConfig, IPowerAppsDatasetContentProps, PowerAppsDatasetControl } from './power-apps/PowerAppsDatasetControl';
import { DatasetControlContext } from '@controls/dataset-control/adapters/root/context';
import { getPcfBoundDatasetHost, IPcfBoundDatasetRenderProps } from './PcfBoundDatasetHost';
import { IPowerAppsDatasetInputs, PowerAppsDatasetBridge } from './power-apps/PowerAppsDatasetBridge';

/** The manifest inputs `PcfBoundDatasetEntry` reads. */
export interface IPcfBoundDatasetEntryInputs extends IPcfDatasetEntryInputs, IPowerAppsDatasetInputs {
    /** The view's starting `parameters.enableEditColumns`, meant for subgrids. */
    EnableEditColumns?: PcfFlagProperty;
    /** The view's starting `parameters.enablePagination`. */
    EnablePagination?: PcfFlagProperty;
    /** The view's starting `parameters.enablePageSizeSwitcher`. */
    EnablePageSizeSwitcher?: PcfFlagProperty;
    /** The view's starting `parameters.enableRecordCount`. */
    EnableRecordCount?: PcfFlagProperty;
    /** JSON column definitions, laid over the host's columns by name. */
    Columns?: ComponentFramework.PropertyTypes.StringProperty;
}

interface IPcfBoundDatasetEntryFrameParameters<TData> {
    /** Its `component` comes from `createPowerAppsDatasetFrame`; only for Power Apps. */
    frame: IPcfReactEntryFrameProps<IPowerAppsDatasetContentProps<TData>>;
}

interface IPcfBoundDatasetEntryRenderParameters<TData> {
    /** Draws the control in place, such as `PcfBoundDatasetGrid`; what the Portal needs. */
    onRenderControl: (props: IPcfBoundDatasetRenderProps) => JSX.Element | null;
    /** Called with each mount's dataset control before it loads, never with a host's own. */
    onSetup?: (datasetControl: IDatasetControl<TData>) => void;
    frame?: never;
}

export type IPcfBoundDatasetEntryParameters<IInputs = unknown, TData = unknown> = (IPcfBoundDatasetEntryFrameParameters<TData> | IPcfBoundDatasetEntryRenderParameters<TData>) & {
    /** Returns the view's `control`, before a script changes it. */
    onConfigureControl: (context: ComponentFramework.Context<IInputs>) => IDatasetControlViewControl;
    /** Defaults to a new form where the host hands no dataset control. */
    isUnavailable?: (context: ComponentFramework.Context<IInputs>) => boolean;
    components?: IPcfReactEntryComponents;
    mock?: IPcfReactEntryMock<IInputs>;
};

const toReactEntryParameters = <IInputs, TData>(parameters: IPcfBoundDatasetEntryParameters<IInputs, TData>): IPcfReactEntryParameters<IInputs, IPowerAppsDatasetContentProps<TData>> => {
    const isUnavailable = parameters.isUnavailable ?? (context => !getPcfBoundDatasetHost(context) && isNewForm(context));
    const { components, mock } = parameters;
    if (parameters.frame) {
        return { frame: parameters.frame, isUnavailable, components, mock };
    }
    const { onRenderControl, onSetup } = parameters;
    return { isUnavailable, components, mock, onRender: props => <PcfBoundDatasetBody {...props} onSetup={onSetup} onRenderControl={onRenderControl} /> };
};

/** What a host with its own dataset control, such as the Portal, calls on a bound PCF. */
export interface IPcfBoundDatasetEntry<IInputs = any> extends ComponentFramework.StandardControl<IInputs, Record<string, never>> {
    /** Runs the client API script on the view the host is opening, before `init`. */
    loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig>;
}

/** Whether a PCF is a bound dataset entry, from any bundle's copy of the library. */
export const isPcfBoundDatasetEntry = (pcf: ComponentFramework.StandardControl<any, any>): pcf is IPcfBoundDatasetEntry => typeof (pcf as Partial<IPcfBoundDatasetEntry>).loadView === 'function';

/** The entry of a PCF bound to a host's data-set, in Power Apps and the Portal. */
export class PcfBoundDatasetEntry<IInputs extends IPcfBoundDatasetEntryInputs, TData = unknown> extends PcfReactEntry<IInputs, Record<string, never>, IPowerAppsDatasetContentProps<TData>> implements IPcfBoundDatasetEntry<IInputs> {
    private _onConfigureControl: (context: ComponentFramework.Context<IInputs>) => IDatasetControlViewControl;
    private _bridge?: PowerAppsDatasetBridge;
    private _hostQueryKey?: string;
    private _bindingContext!: ComponentFramework.Context<IInputs>;
    //outlives the mounts, so a script gets the config it last set
    private _binding?: PcfBoundDatasetBindings<TData>;

    constructor(parameters: IPcfBoundDatasetEntryParameters<IInputs, TData>) {
        super(toReactEntryParameters(parameters));
        this._onConfigureControl = parameters.onConfigureControl;
    }

    public async loadView(context: ComponentFramework.Context<IInputs>, hostView: IPcfBoundDatasetHostView): Promise<IPcfBoundDatasetConfig> {
        return await this._getBinding(context).load(getPcfBoundDatasetHost(context)!.datasetControl as IDatasetControl<TData>, hostView);
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        super.init(context, notifyOutputChanged, state, container);
        //the host loads the view through loadView and keeps the query
        if (getPcfBoundDatasetHost(context)) {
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

    private _loadConfig = async (datasetControl: IDatasetControl<TData>): Promise<IPowerAppsDatasetConfig<TData>> => {
        const query = this._bridge!.getQuery();
        const { EnableEditColumns, EnablePagination, EnablePageSizeSwitcher, EnableRecordCount } = this.context.parameters;
        const parameters = withoutUnset({
            enableEditColumns: toFlag(EnableEditColumns?.raw),
            enablePagination: toFlag(EnablePagination?.raw),
            enablePageSizeSwitcher: toFlag(EnablePageSizeSwitcher?.raw),
            enableRecordCount: toFlag(EnableRecordCount?.raw),
        });
        const { view, metadata } = await this._binding!.load(datasetControl, { id: query.viewId, name: query.title, columns: query.columns, parameters });
        return { view: { ...view, dataSource: query.fetchXml }, metadata };
    };

    private _getBinding(context: ComponentFramework.Context<IInputs>): PcfBoundDatasetBindings<TData> {
        this._bindingContext = context;
        return this._binding ??= new PcfBoundDatasetBindings<TData>({
            getBinding: name => (this._bindingContext.parameters as unknown as Record<string, ComponentFramework.PropertyTypes.Property | undefined>)[name]?.raw,
            getScript: () => getPcfDatasetScript(this._bindingContext),
            languageId: context.userSettings.languageId,
            getControl: () => this._onConfigureControl(this._bindingContext),
        });
    }
}

//the Portal hands its own dataset control, Power Apps none
const PcfBoundDatasetBody = <TData,>(props: IPowerAppsDatasetContentProps<TData> & IPcfBoundDatasetEntryRenderParameters<TData>) => {
    const host = getPcfBoundDatasetHost(props.context);
    if (host) {
        return <DatasetControlContext.Provider value={host.datasetControl}>{props.onRenderControl({ getRecordCommands: host.getRecordCommands })}</DatasetControlContext.Provider>;
    }
    return <PowerAppsDatasetControl {...props}>{props.onRenderControl({ getRecordCommands: props.getRecordCommands })}</PowerAppsDatasetControl>;
};
